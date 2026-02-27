import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

const items = [
  { label: "BDT", value: "BDT" },
  { label: "RUP", value: "RUP" },
 
];

export function SelectDemo() {
  const [selected, setSelected] = useState(""); // default empty

  return (
    <Select onValueChange={setSelected} value={selected || "select-usd"}>
      <SelectTrigger className="w-full max-w-20 border-0 shadow-none focus:ring-0">
        <SelectValue placeholder="USD" />
      </SelectTrigger>

      <SelectContent className=" ">
        <SelectGroup>
          <SelectItem value="select-usd" className="text-black text-sm">
            USD
          </SelectItem>

          {/* Other items */}
          {items.map((item) => (
            <SelectItem
              key={item.value}
              value={item.value}
              className="hover:bg-blue-100 rounded-md px-3 py-1 text-sm"
            >
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}




const AllLang = [
  { label: "BAN", value: "BAN" },
  { label: "HND", value: "HND" },
 
];

export function LangDemo() {
  const [selected, setSelected] = useState(""); // default empty

  return (
    <Select onValueChange={setSelected} value={selected || "all-Lang"}>
      <SelectTrigger className="w-full max-w-20 border-0 shadow-none focus:ring-0">
        <SelectValue placeholder="ENG" />
      </SelectTrigger>

      <SelectContent className=" ">
        <SelectGroup>
          <SelectItem value="all-Lang" className="text-black text-sm">
           ENG
          </SelectItem>

          {/* Other items */}
          {AllLang.map((item) => (
            <SelectItem
              key={item.value}
              value={item.value}
              className="hover:bg-blue-100 rounded-md px-3 py-1 text-sm"
            >
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

