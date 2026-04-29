import Title from "../ui/title";
import TitleBtn from "./titleBtn";
import WeatherContent from "../ui/weatherContent";
import WeatherCard from "../ui/weatherCard";
import Overview from "../ui/overview";
import overviewImg from "../assets/img/overview3.png";
import overviewImg2 from "../assets/img/overview.png";
import overviewImg3 from "../assets/img/overview2.png";
import overviewImg4 from "../assets/img/overview4.png";
import MapCard from "../ui/mapCard";
import mapImg from "../assets/img/Images.png";
import type { CurrentWeather, ForecastWeather } from "../data/data";

interface Props {
  weather: CurrentWeather
  forecast: ForecastWeather
}
const MainWeather = ({ weather, forecast }: Props) => {
  const dailyData = forecast.list.filter((item: any) =>
    item.dt_txt.includes("12:00:00"),
  );
  const formatTime = (unix: number) => {
    return new Date(unix * 1000).toLocaleTimeString("en-US", {
      minute: "2-digit",
      hour: "2-digit",
      hour12: false,
    });
  };
  const time = new Date().toLocaleTimeString("en-US", {
    minute: "2-digit",
    hour: "2-digit",
    hour12: false,
  });
  const week = new Date().toLocaleDateString("en-US", {
    weekday: "long",
  });

  return (
    <section>
      <div className="flex justify-between items-center">
        <div className="mt-7 flex items-center gap-[15px]">
          <Title
            className="text-(--gray) hover:text-(--white) duration-300"
            title="Today"
          />
          <Title
            className="text-(--gray) hover:text-(--white) duration-300"
            title="Tomorrow"
          />
          <Title
            className="text-(--gray) hover:text-(--white) duration-300"
            title="Next 7 days"
          />
        </div>
        <div className="flex items-center gap-2">
          <TitleBtn content="Forecast" />
          <TitleBtn content="Air Quality" />
        </div>
      </div>
      <div className="mt-[30px] flex gap-[39px]">
        <div className="bg-(--main-card) w-[257px] p-[18px_12px] h-[226px] rounded-[25px]">
          <div className="flex  justify-between">
            <div>
              <h3 className="font-semibold text-[16px] text-[#0F0F11]">
                {week}
              </h3>
              <h2 className="text-[#0F0F11] font-semibold text-[36px] mt-[15px]">
                {weather.main.temp ? Math.round(weather?.main.temp) : "--"}°C
              </h2>
              <div className="mt-[11px]">
                <WeatherContent
                  text="Real Feel"
                  temp={weather?.main?.feels_like}
                  unit="C°"
                />
                <WeatherContent
                  temp={weather?.wind.speed}
                  unit="km/h"
                  text="Wind N-E."
                />
                <WeatherContent
                  temp={weather?.main?.pressure}
                  unit="MB"
                  text="Pressure"
                />
                <WeatherContent
                  temp={weather?.main?.humidity}
                  text="Humidity"
                  unit="%"
                />
              </div>
            </div>
            <div>
              <h3 className="text-[#0F0F11] font-semibold text-[16px]">
                {time}
              </h3>
              <img
                className="w-[66px] h-[53px] mt-[11px]"
                src={`https://openweathermap.org/img/wn/${weather?.weather?.[0]?.icon}@2x.png`}
                alt=""
              />
              <div className="mt-[25px]">
                <WeatherContent
                  text="Sunrise"
                  temp={formatTime(weather?.sys?.sunrise)}
                />
                <WeatherContent
                  text="Sunset"
                  temp={formatTime(weather?.sys?.sunset)}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-[39px]">
          {dailyData?.map((item: any) => (
            <div key={item.dt}>
              <WeatherCard
                week={new Date(item.dt * 1000).toLocaleString("en-US", {
                  weekday: "short",
                })}
                image={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                temperature={Math.round(item.main.temp)}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-[30px]">
        <Title className="text-(--white)" title="Today's Overview" />
        <div className="mt-[31px] flex gap-[35px]">
          <div className="grid grid-cols-2 gap-[40px]">
            <Overview
              temp={weather?.wind?.speed}
              title="Wind Status"
              image={overviewImg}
              value="km/h"
              subtitle="6.20 AM"
            />
            <Overview
              title="UV Index"
              image={overviewImg2}
              temp={weather?.main?.pressure}
              value="UV"
            />
            <Overview
              title="Humidity"
              image={overviewImg3}
              temp={weather?.main?.humidity}
              value="%"
              subtitle="The dew point is 270 right now"
            />
            <Overview
              title="Visibility "
              image={overviewImg4}
              temp={Math.round((weather?.visibility ?? 0) / 1000)}
              value="km"
              subtitle="Haze is affecting visibility"
            />
          </div>
          <div>
            <MapCard
              image={mapImg}
              text="Explore global map of wind weather and ocean condition"
              btnText="GET STARTED"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainWeather;
