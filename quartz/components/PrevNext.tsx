import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { QuartzPluginData } from "../plugins/vfile"
import { resolveRelative } from "../util/path"
import { classNames } from "../util/lang"

// 본문 글: "01-machine-learning/" 같은 번호 폴더 안에 있고, title이 "1.2 ..."로 시작하는 글.
// Preliminary 노트, 장 index, 홈은 해당하지 않으므로 링크가 생기지 않는다.
function postNumber(file: QuartzPluginData): [number, number] | null {
  if (!/^\d+-[^/]+\//.test(file.slug ?? "")) return null
  const match = file.frontmatter?.title?.match(/^\s*(\d+)\.(\d+)(?!\d)/)
  return match ? [Number(match[1]), Number(match[2])] : null
}

const PrevNext: QuartzComponent = ({ fileData, allFiles, displayClass }: QuartzComponentProps) => {
  if (!postNumber(fileData)) return null

  const posts = allFiles
    .flatMap((file) => {
      const number = postNumber(file)
      return number ? [{ file, number }] : []
    })
    .sort((a, b) => a.number[0] - b.number[0] || a.number[1] - b.number[1])
    .map(({ file }) => file)

  const index = posts.findIndex((file) => file.slug === fileData.slug)
  if (index === -1) return null

  const prev = posts[index - 1]
  const next = posts[index + 1]
  if (!prev && !next) return null

  return (
    <nav class={classNames(displayClass, "prev-next")} aria-label="이전 글, 다음 글">
      {prev && (
        <a href={resolveRelative(fileData.slug!, prev.slug!)} class="internal prev" rel="prev">
          <span>← 이전 글</span>
          {prev.frontmatter?.title}
        </a>
      )}
      {next && (
        <a href={resolveRelative(fileData.slug!, next.slug!)} class="internal next" rel="next">
          <span>다음 글 →</span>
          {next.frontmatter?.title}
        </a>
      )}
    </nav>
  )
}

export default (() => PrevNext) satisfies QuartzComponentConstructor
