import {
  LLMS_TXT_CACHE_CONTROL,
  LLMS_TXT_CONTENT_TYPE,
} from "@/constants/llmsTxt";
import { buildLlmsFullTxt } from "@/lib/llmsFullTxt";

export const dynamic = "force-static";

export const GET = () =>
  new Response(buildLlmsFullTxt(), {
    headers: {
      "Content-Type": LLMS_TXT_CONTENT_TYPE,
      "Cache-Control": LLMS_TXT_CACHE_CONTROL,
    },
  });
