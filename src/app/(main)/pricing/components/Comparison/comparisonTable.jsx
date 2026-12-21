import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { comparisonFeatures } from "@/data/pricingPlans"
import { Check, Minus, Star } from "lucide-react"

const ComparisonTable = () => {
  return (
    <div className="max-w-300 w-full mx-auto">
      <Table className={"table-fixed"}>
        <TableHeader>
          <TableRow>
            <TableHead className={"text-secondary-text text-xs leading-4 tracking-[8%] px-7 py-4"}>FEATURES</TableHead>
            <TableHead className={"font-fraunces text-primary-text font-semibold text-[22px] leading-7 py-4"}>Free <span className="font-dm-sans font-normal text-sm text-secondary-text">৳0</span></TableHead>
            <TableHead className={"bg-third-bg py-4 px-7"}>
              <div className="flex items-center gap-2">
                <p className="font-fraunces font-semibold text-[22px] leading-7 text-white-text">Premium</p>
                <Star size={18} className="fill-secondary-bg stroke-none" />
                <p className="text-sm text-white-text/70">৳1500 once</p>
              </div>
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {comparisonFeatures.map(feature => (
            <TableRow key={feature.id}>
              <TableCell className={"pl-7 py-5.25 leading-6.5 text-primary-text"}>{feature.name}</TableCell>

              <TableCell>
                <div className={`flex items-center gap-2 text-sm leading-5.5 ${
                    feature.free === "Not available" ||
                    feature.free === "Ads shown" ||
                    feature.free === "Standard listing" ||
                    feature.free === "Free lessons only" ||
                    feature.free === "No badge"
                    ? "text-secondary-text"
                      : "text-primary-text"
                    }`}>
                  {feature.free === "Not available" ||
                  feature.free === "Ads shown" ||
                  feature.free === "Standard listing" ||
                  feature.free === "Free lessons only" ||
                  feature.free === "No badge" 
                  ? 
                  (
                    <span className="bg-pill-bg rounded-full w-fit p-1.25">
                      <Minus size={14} className="text-secondary-text" />
                    </span>
                  ) 
                  : 
                  (
                    <span className="bg-secondary-bg rounded-full w-fit p-1.25">
                      <Check size={14} className="text-primary-text" />
                    </span>
                  )}
                  {feature.free}
                </div>
              </TableCell>

              <TableCell className={"px-7 bg-secondary-bg/14"}>
                <div className="flex items-center gap-2 font-bold text-sm text-primary-text leading-5">
                  <span className="bg-third-bg rounded-full w-fit p-1.25">
                    <Check size={14} className="text-third-text" />
                  </span>
                  {feature.premium}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export default ComparisonTable