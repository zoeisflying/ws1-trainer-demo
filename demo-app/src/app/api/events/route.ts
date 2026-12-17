import type { CreateEventInput } from "@/types/event";

const MAX_CAPACITY = 200;

export function validateEventInput(input: CreateEventInput): string | null {
  if (!input.title.trim()) {
    return "Tên sự kiện không được để trống";
  }
  return null;
}

export { MAX_CAPACITY };
