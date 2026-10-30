import { moviesApi } from "@/features/movies/api";
import { NextResponse } from "next/server";

export const GET = async () => {
  let status = true;
  let message = "success";

  try {
    const homeData = await moviesApi.home();
    return NextResponse.json({
      status,
      message,
      data: homeData,
    });
  } catch (error) {
    status = false;
    message = "error";
    console.log(error);
    return NextResponse.json({
      status,
      message,
    });
  }
};
