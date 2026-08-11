export type EventItem={
    title:string;
    image:string;
    slug: string;
    location: string;
    date: string;
    time: string;
};

export const events:EventItem[]=[
    {image:"/images/event1.png",title:"React Summit US 2023",slug:"react-summit-us-2023",location:"New York",date:"2023-07-15",time:"10:00 AM"},
    {image:"/images/event2.png",title:"Stack Overflow Conference",slug:"stack-overflow-conference",location:"San Francisco",date:"2023-08-20",time:"2:00 PM"},
    {image:"/images/event3.png",title:"UI/UX Design Conference",slug:"ui-ux-design-conference",location:"Los Angeles",date:"2023-09-10",time:"6:00 PM"},
    {image:"/images/event4.png",title:"Backend Developer Summit",slug:"backend-developer-summit",location:"Chicago",date:"2023-10-05",time:"11:00 AM"},
    {image:"/images/event5.png",title:"Data Science Conference",slug:"data-science-conference",location:"Seattle",date:"2023-11-15",time:"4:00 PM"},
]