"use client";

import { useState } from "react";
import axios from "axios";
import { createPDF } from "@/lib/pdf";
import { ToastContainer, toast } from "react-toastify";
import Image from "next/image";
import "react-toastify/dist/ReactToastify.css";

export default function Page() {
  const [prompt, setPrompt] = useState("");
  const [data, setData] = useState(null);
  const [loadingGenerate, setLoadingGenerate] = useState(false);
  const [loadingEdit, setLoadingEdit] = useState(false);

  const callApi = async (step = "generate") => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt!",);
      return;
    }

    try {
      step === "generate" ? setLoadingGenerate(true) : setLoadingEdit(true);
      const res = await axios.post("/api/image", { prompt, step });
      console.log("res.data",res.data)
      setData(res.data);
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.error || "Image generation failed", {
        position: "top-right",
      });
    } finally {
      step === "generate" ? setLoadingGenerate(false) : setLoadingEdit(false);
    }
  };

  const exportPDF = async () => {
    if (!data) {
      toast.error("No image to export!", );
      return;
    }

    const pdfBytes = await createPDF({
      prompt: data.prompt,
      imageUrl: data.image,
      timestamp: data.timestamp,
    });

    const blob = new Blob([pdfBytes], { type: "application/pdf" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "ai-image.pdf";
    link.click();
  };

  return (
    <main className="p-8 flex flex-col gap-4 items-center">
      <ToastContainer />
      <h1 className="text-2xl font-bold">AI Image Generator</h1>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter prompt"
        className="border p-2 w-96 rounded resize-none"
        rows={4}
      />

      <div className="flex gap-2 mt-2">
        <button
          onClick={() => callApi("generate")}
          disabled={loadingGenerate}
          className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 disabled:opacity-50"
        >
          {loadingGenerate ? "Generating..." : "Generate"}
        </button>

        {data && (
          <button
            onClick={() => callApi("edit")}
            disabled={loadingEdit}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loadingEdit ? "Editing..." : "Edit/Enhance"}
          </button>
        )}


        {data && <button  className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 disabled:opacity-50"
        onClick={()=>{
          setPrompt("")
          setData(null)}}>
          reset
          </button>}
      </div>

      {data?.image && (
        <>
          <Image
            src={data.image}
            height={500}
            width={500}
            alt="AI generated"
            className="w-96 rounded shadow mt-4"
          />
          <button
            onClick={exportPDF}
            className="bg-green-600 text-white px-4 py-2 rounded mt-2 hover:bg-green-700"
          >
            Export PDF
          </button>
        </>
      )}
    </main>
  );
}
