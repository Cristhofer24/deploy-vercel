import type { TabContainerProps } from "@/type/TabInterface";
import { useState } from "react";


export default function TabContainer({ tab }: TabContainerProps) {
    const [active, setActive] = useState(tab[0]?.key);
    const currentTab = tab.find(tab => tab.key === active);

    return (
        <div className="w-full">
            <div className="flex border-b gap-4 mb-4">
                {
                    tab.map(tab => (
                        <button
                            key={tab.key}
                            onClick={() => setActive(tab.key)}
                            className={`px-4 py-2 font-semibold border-r-2 border-l-2 border-t-2 rounded-t-lg bg-quantumGrey   ${active === tab.key ? " bg-blue-400 text-cincWhite " : "text-gray-500"
                                }`}
                        >
                            {tab.label}
                        </button>

                    )
                    )
                }
            </div>
            <div>
                {currentTab?.content}
            </div>

        </div>
    )
}

