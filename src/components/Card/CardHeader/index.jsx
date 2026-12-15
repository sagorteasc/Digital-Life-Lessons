import Design1 from "./Design1"
import Design2 from "./Design2"
import Design3 from "./Design3"
import Design4 from "./Design4"

const CardHeader = {
    "Personal Growth": {
        component: Design1,
        avatarDesign: "bg-third-bg text-third-text"
    },
    "Mindset": {
        component: Design2,
        avatarDesign: "bg-secondary-bg text-primary-text"
    },
    "Career": {
        component: Design3,
        avatarDesign: "bg-pill-bg text-primary-text"
    },
    "Relationships": {
        component: Design4,
        avatarDesign: "bg-third-bg text-white-text"
    },
    "Mistakes Learned": {
        component: Design1,
        avatarDesign: "bg-third-bg text-third-text"
    }
};

export default CardHeader