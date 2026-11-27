import { handleWaitlistPost } from "@/features/waitlist/server/handle-waitlist-post";

export function POST(request: Request) {
  return handleWaitlistPost(request);
}
