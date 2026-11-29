-- Start each section (H1 title, H2 sessions) on a new page. The title and the
-- first section share page 1, so no break is emitted before them.
local PAGE_LEVEL = 2
local seen = { [1] = false, [2] = false }

function Header(el)
  if el.level > PAGE_LEVEL then return nil end
  if not seen[el.level] then
    seen[el.level] = true
    return nil
  end
  return { pandoc.RawBlock('latex', '\\newpage'), el }
end

-- `<!-- pagebreak -->` in the markdown becomes a forced break.
function RawBlock(el)
  if el.format:match('html') and el.text:match('pagebreak') then
    return pandoc.RawBlock('latex', '\\newpage')
  end
end
