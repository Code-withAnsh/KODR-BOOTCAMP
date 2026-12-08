import { useState } from "react";
import axios from "axios";

const App = () => {
  const [urls, seturls] = useState([]);
  const [inputValue, setinputValue] = useState("");
  const [currenturl, setcurrenturl] = useState(null);
  const [copiedUrlId, setCopiedUrlId] = useState(null);
  const [copyError, setCopyError] = useState("");
async function urlFetch() {
    const response = await axios.post("/api/url",{
      url:inputValue//backend me wo {url} read karta hai ab hum fronted se url jo bhej rhe hai wo whi inputvalue hai
    });
    const newUrl = response.data.data;
    seturls((previousUrls) => [newUrl, ...previousUrls].slice(0, 7));
    //it give CORS- cross origin error becouse our frontend is on 5173
    //backend on 3000 browser mana kar dega so vite me jake setupt kar denge
    console.log(response.data.data.shortCode);
    setcurrenturl(response.data.data.shortCode);//setcurrenturl ke andar code chala gya aur currenturl ussi code ko dikhayegi
    
  }
  async function copyURL(url) {
    setCopyError("");
    try {
      await navigator.clipboard.writeText(
        `http://localhost:3000/${url.shortCode}`
      );
      setCopiedUrlId(url._id);
    } catch {
      setCopyError(
        "Could not copy the short URL. Check clipboard access and try again."
      );
    }
  }
  async function deleteURL (id) {
    await axios.delete(`/api/url/${id}`)
    seturls((previousUrls)=>
    previousUrls.filter((url)=>url._id!==id))
  }
  return (
    <main className="flex min-h-screen items-start justify-center bg-[#14251d] px-5 pt-10">
      <section className="w-full max-w-2xl rounded-2xl border border-[#385343] bg-[#20382c] p-3 shadow-[0_12px_35px_rgba(0,0,0,0.24)]">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="url"
            aria-label="Long URL"
            placeholder="Paste a long URL here"
            value={inputValue}
            onChange={(event) => setinputValue(event.target.value)}
            className="min-w-0 flex-1 rounded-xl border border-[#385343] bg-[#192d23] px-4 py-3.5 text-base text-[#eef3ef] outline-none transition placeholder:text-[#a3b3a8] focus:border-[#789681] focus:ring-4 focus:ring-[#789681]/20"
          />
          <button
            onClick={urlFetch}
            type="button"
            className="rounded-xl bg-[#527461] px-6 py-3.5 font-semibold text-[#f5f7f5] transition hover:bg-[#638773] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3b9a9] active:scale-[0.98]"
          >
            Shorten
          </button>
        </div>
        {currenturl && (
          <p className="mt-4 text-[#dce8df]">
            Short URL: <a href={`http://localhost:3000/${currenturl}`}
            className="font-semibold text-[#a9c5b2] underline">
              http://localhost:3000/{currenturl}
            </a>
          </p>
        )}
        <div className="mt-6 border-t border-[#385343] pt-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#dce8df]">
              Recent URLs
            </h2>
            <span className="text-xs text-[#a3b3a8]">Up to 7</span>
          </div>
          {urls.length === 0 ? (
            <p className="rounded-xl bg-[#192d23] px-4 py-5 text-sm text-[#a3b3a8]">
              Your shortened URLs will appear here.
            </p>
          ) : (
            <ul className="space-y-3">
              {urls.map((url) => (
                <li
                  key={url._id ?? url.shortCode}
                  className="flex flex-col gap-4 rounded-xl border border-[#385343] bg-[#192d23] p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 space-y-1">
                    <p className="truncate text-sm text-[#a3b3a8]">
                      {url.originalUrl}
                    </p>
                    <a
                      href={`http://localhost:3000/${url.shortCode}`}
                      className="break-all text-sm font-semibold text-[#a9c5b2] underline underline-offset-4"
                    >
                      http://localhost:3000/{url.shortCode}
                    </a>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => copyURL(url)}
                      className="rounded-lg border border-[#527461] px-3 py-2 text-sm font-medium text-[#dce8df] transition hover:bg-[#315c45]"
                    >
                      {copiedUrlId === url._id ? "Copied!" : "Copy"}
                    </button>
                    <button
                    onClick={()=>deleteURL(url._id)}
                      type="button"
                      className="rounded-lg border border-[#805555] px-3 py-2 text-sm font-medium text-[#e7bcbc] transition hover:bg-[#563737]"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {copyError && (
            <p className="mt-3 text-sm text-[#f0a6a6]" role="alert">
              {copyError}
            </p>
          )}
        </div>
      </section>
    </main>
  );
};

export default App;
