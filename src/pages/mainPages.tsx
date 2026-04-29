import { Bell, LayoutGrid, MapPin, Moon, Search, Sun } from "lucide-react";
import Button from "../ui/button";
import { useState } from "react";
import authImg from "../assets/img/auth.jpg";
import MainWeather from "./mainWeather";
import Dashboard from "./dashBoard";
import { useQuery } from "@tanstack/react-query";
import { SkeletonLoader } from "./skeletion";

const MainPages = () => {
  const [input, setInput] = useState<string>("");
  const [city, setCity] = useState<string>("jizzakh");
  const [isDark, setIsdark] = useState<boolean>(true);
  const API_KEY = import.meta.env.VITE_API_KEY;

  const getData = async (city: string) => {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
    );
    const data = await res.json();
    console.log(data);
    return data;
  };

  const getForecast = async (city: string) => {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`)
    const data = res.json()
    return data

  }

  const { data, isLoading, error } = useQuery({
    queryKey: ["Weather", city],
    queryFn: () => getData(city),
    enabled: !!city,
  });


  const { data: forecast, isLoading: forecastLoading } = useQuery({
    queryKey: ["Forecast", city],
    queryFn: () => getForecast(city),
    enabled: !!city

  })
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (!input.trim()) {
      alert("Please enter a city")
      return
    }
    e.preventDefault();
    setCity(input);
    setInput("");
  };
  if (isLoading || forecastLoading)
    return (
      <SkeletonLoader />
    );
  if (error) return <h1 className="text-(--white) font-bold text-[30px]">Error</h1>;

  return (
    <div className="container bg-[#111015] rounded-[16px] ">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-[14px]">
          <Button icon={<LayoutGrid size={25} />} />
          <Button icon={<Bell size={25} />} />
          <h1 className="flex text-(--white)  font-normal text-[18px] items-center gap-2">
            <MapPin className="text-(--white)" size={25} />
            {data?.name}, {data?.sys.country}
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-[492px] w-[46px] flex p-[11px_29px]  gap-3  rounded-[10px] bg-(--black)"
        >
          <button type="submit" className="text-(--white) ">
            <Search />
          </button>
          <input
            value={input}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setInput(e.target.value)
            }
            type="search"
            className="text-(--form) outline-none"
            placeholder="Search City"
          />
        </form>
        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              setIsdark(!isDark);
              document.documentElement.classList.toggle("dark");
            }}
            className={`relative flex items-center w-16 h-8 rounded-full p-1 transition-colors duration-300 ${isDark ? "bg-yellow-300 border border-yellow-300" : "bg-[#19191B] border border-[#626161]"}`}
          >
            <span
              className={`absolute w-6 h-6 rounded-full flex items-center justify-center shadow transition-all duration-300 ${isDark ? "left-1 bg-white text-yellow-500" : "left-9 text-[#1E1E1E] bg-[#D8E9F9]"}`}
            >
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
            </span>
          </button>
          <img
            className="w-[40px] rounded-full h-[40px]"
            src={authImg}
            alt=""
          />
        </div>
      </div>
      <div className="flex justify-between ">
        <div className="flex-1">
          <MainWeather weather={data} forecast={forecast} />
        </div>
        <div className="w-[350px] shrink-0">
          <Dashboard forecast={forecast} />
        </div>
      </div>
    </div>
  );
};

export default MainPages;
