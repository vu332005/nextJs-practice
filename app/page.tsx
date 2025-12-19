import ClientSlider from "../components/ClientSlider";
import ServerCard from "../components/ServerCard";

export default function Home() {
  return (
    <div className="p-10">
      <ClientSlider>
        <ServerCard />
        <ServerCard />
        <ServerCard />
      </ClientSlider>
    </div>
  );
}
