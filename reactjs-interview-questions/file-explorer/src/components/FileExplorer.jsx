import React, { useState, useRef } from "react";
import "./FileExplorer.css";

export const FileExplorer = ({ explorer }) => {
    const { name, isFolder, items = [] } = explorer;
    const [isExpanded, setIsExpanded] = useState(false);
    const [inputCoonfig, setInputConfig] = useState({isVisible: false, type: null})
    const newItemRef = useRef(null);

    const handleClick = (e) => {
        e.stopPropagation();
        setIsExpanded(!isExpanded);
    };

    const handleAddItem = (e, type) => {
        e.stopPropagation();
        setIsExpanded(true);
        setInputConfig({
            isVisible: true,
            type
        })
        newItemRef.current?.focus();
    };
    
    const handleBlur = () => {
        setInputConfig({
            isVisible: false,
            type: null
        })
    }

    const onAddItem = (e) => {
        if(e.keyCode === 13 && e.target.value){
            const { value } = e.target;
            const isFolderInput = inputCoonfig.type === 'folder'

            setInputConfig({
                isVisible: false,
                type: null
            });
            
            items.push({
                name: value,
                isFolder: isFolderInput,
                items: [],
                id: Math.floor(Math.random()* 100)
            })
        }
    }

    // Extract children rendering for clarity
    let folderChildren = null;
    if (isFolder && isExpanded && items.length > 0) {
        folderChildren = items.map((item, idx) => (
            <div key={item.name + idx}>
                <FileExplorer explorer={item} />
            </div>
        ));
    }

    // return (
    //     <>
    //         <div onClick={handleClick} className={isFolder ? "folder" : "file" }>
    //             <div>{isFolder ? "📁" : "📄"}{name}</div>
    //             {folderChildren}
    //         </div>
    //     </>
    // )

    return (
        <>
            {isFolder ? (
                <div onClick={handleClick} className="folder item">
                    <div className="folder-name">
                        <div>
                            {"📁 "}
                            {name}
                        </div>
                        <div>
                            <button onClick={(e) => handleAddItem(e, "folder")}>
                                Folder +
                            </button>
                            <button onClick={(e) => handleAddItem(e, "file")}>File +</button>
                        </div>
                    </div>
                    {inputCoonfig.isVisible && <div className="item">
                        <span>{inputCoonfig.type === 'folder' ? "📁 " : "📄 "}</span>
                        <input type='text' ref={newItemRef} autoFocus onBlur={handleBlur} onKeyDown={onAddItem}/>
                    </div>
                        }
                    {folderChildren}
                </div>
            ) : (
                <div className="file item">
                    <span className="file-name">
                        {"📄 "}
                        {name}
                    </span>
                </div>
            )}
        </>
    );
};
