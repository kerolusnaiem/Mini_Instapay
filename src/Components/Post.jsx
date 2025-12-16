

export default function Post({content,likesNo,commentsNo,className,hasImage,url}) {
    

    return (
      <div className={`w-full rounded-2xl border p-4 flex flex-col gap-3 ${className}`}>
        <h1>{content}</h1>
        <button className="btn btn-primary">Likes No : {likesNo}</button>
        <button className="btn btn-primary">Comments No : {commentsNo}</button>
         {
            hasImage && <img src={url} className="w-full h-[250px] object-contain"/>
         }
      </div>
    )
}
