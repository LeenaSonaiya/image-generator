// import OpenAI from "openai";
// import { NextResponse } from "next/server";

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// export async function POST(req) {
//   try {
//     console.log("process.env.OPENAI_API_KEY", process.env.OPENAI_API_KEY);
//     const { prompt } = await req.json();

//     if (!prompt) {
//       return NextResponse.json({ error: "Prompt required" }, { status: 400 });
//     }

//     // const result = await openai.images.generate({
//     //   prompt: "A cute baby sea otter",
//     //   n: 1,
//     //   size: "1024x1024",
//     // });
//     // console.log("result", result);
//     // let image_url = result.data.data[0].url;

//     const dummyImageUrl = "/placeholder-image.png";
//     return NextResponse.json({
//       // image: image_url,
//       image: dummyImageUrl,
//       prompt,
//       timestamp: new Date().toISOString(),
//     });
//   } catch (error) {
//     console.log("🚀 ~ error:", error);
//     return NextResponse.json(
//       { error: "Image generation failed" },
//       { status: 500 }
//     );
//   }
// }


import OpenAI from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

let lastGeneratedImageUrl = null;

export async function POST(req) {
  try {
    const { prompt, step } = await req.json(); // step: "generate" or "edit"

    if (!prompt) {
      return NextResponse.json({ error: "Prompt required" }, { status: 400 });
    }

    //  Dummy imgg
    const dummyGenerate = "/placeholder-image.png";
    const dummyEdit = "/placeholder-image-edited.jpg";

    // OpenAI API 
    /*
    let imageUrl;
    if (step === "generate") {
      const result = await openai.images.generate({
        prompt,
        n: 1,
        size: "1024x1024",
      });
      imageUrl = result.data[0].url;
      
    } else if (step === "edit") {
      const result = await openai.images.edit({
        image: lastGeneratedImageUrl, 
        prompt,
        n: 1,
        size: "1024x1024",
      });
      imageUrl = result.data[0].url;
    }
      lastGeneratedImageUrl = imageUrl; 
    */

    // Use dummy
    const imageUrl = step === "edit" ? dummyEdit : dummyGenerate;

    return NextResponse.json({
      image: imageUrl,
      prompt,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Image generation failed" },
      { status: 500 }
    );
  }
}
