import Image from "next/image";

export default function Illustration() {
  return (
    <div className="flex justify-center items-center flex-1">
      <Image
        src="/images/illustration.png"
        alt="FAQ"
        width={420}
        height={350}
        className="object-contain"
      />
    </div>
  );
}
