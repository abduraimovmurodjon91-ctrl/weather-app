import Skeleton from "react-loading-skeleton"
import "react-loading-skeleton/dist/skeleton.css"

export const SkeletonLoader = () => {
  return (
    <div className="container bg-[#111015] rounded-[16px] mb-[10px]">
      <div className="flex justify-between items-center">
        <Skeleton width={200} height={40} />
        <Skeleton width={492} height={46} />
        <Skeleton width={100} height={40} />
      </div>
      <div className="mt-[40px] flex justify-between">
        <div>
          <div className="flex items-center gap-[39px]">
            <div >
              <Skeleton width={257} height={226} borderRadius={25} />
            </div>
            <div className="flex items-center gap-[39px] ">
              <Skeleton width={96} height={226} borderRadius={30} />
              <Skeleton width={96} height={226} borderRadius={30} />
              <Skeleton width={96} height={226} borderRadius={30} />
              <Skeleton width={96} height={226} borderRadius={30} />
              <Skeleton width={96} height={226} borderRadius={30} />
              <Skeleton width={96} height={226} borderRadius={30} />
            </div>
          </div>
          <div className="mt-[50px]">
            <div className="flex items-center gap-[35px]">
              <div className="grid grid-cols-2 gap-[40px]">
                <Skeleton width={290} height={245} borderRadius={15} />
                <Skeleton width={290} height={245} borderRadius={15} />
                <Skeleton width={290} height={245} borderRadius={15} />
                <Skeleton width={290} height={245} borderRadius={15} />
              </div>
              <div>
                <Skeleton width={420} height={530} borderRadius={30} />
              </div>
            </div>
          </div>
        </div>
        <div>
          <div>
            <div>
              <Skeleton width={297} height={226} borderRadius={12} />
            </div>
            <div className="mt-[40px] flex flex-col gap-[27px] items-center">
              <Skeleton width={297} height={110} borderRadius={15}/>
              <Skeleton width={297} height={110} borderRadius={15}/>
              <Skeleton width={297} height={110} borderRadius={15}/>
              <Skeleton width={297} height={110} borderRadius={15}/>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}