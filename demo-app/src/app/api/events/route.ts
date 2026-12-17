import type { CreateEventInput } from "@/types/event";

const MAX_CAPACITY = 100;

export function validateEventInput(input: CreateEventInput): string | null {
  if (!input.title.trim()) {
    return "Tên sự kiện không được để trống";
  }
  if (input.maxCapacity <= 0 || input.maxCapacity > MAX_CAPACITY) {
    return "Sức chứa phải nằm trong khoảng 1 đến 100";
  }
  return null;
}

export { MAX_CAPACITY };
