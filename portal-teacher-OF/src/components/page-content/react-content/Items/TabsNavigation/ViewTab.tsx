import TabContainer from "@/components/page-content/ui/ui-react/TabContainer"
import CourseReport from "./TabsItem/CourseReport"
import StudentReport from "./TabsItem/StudentReport"


export default function ViewTab() {
    const tabs =[
        {
            key:"Student-id",
            label:"Student Report",
            content:<StudentReport/>
        },
        {
            key:"Course-id",
            label:"Course Report",
            content:<CourseReport/>
        }
    ]


  return (
    <div className="p-3">
      <TabContainer tab={tabs}/>

    </div>
  )
}

