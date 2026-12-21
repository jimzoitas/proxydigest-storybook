import{j as a}from"./iframe-BmByrr4k.js";import{T as s}from"./truncated-markdown-BDalOiNb.js";import"./preload-helper-PPVm8Dsz.js";import"./button-uTJt83aR.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BbxtmZtN.js";import"./useRender-C8ubuo-j.js";import"./useRenderElement-CfYZvgoT.js";import"./Indicator-DJJOXQ5y.js";import"./cn-a2cGjBH1.js";import"./Button-kIJ-NXAc.js";import"./useButton-DROOd3Sf.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-y9zYCbI9.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BmXIy2Zn.js";import"./createLucideIcon-BQUw3Uu4.js";import"./encodeBlobUrl-FLx_wV7M.js";import"./markdown-segments-7mCb-UFt.js";import"./markdown-table-5BLeDQa8.js";import"./table-cell-sizing-quHNRlmD.js";import"./constants-_pE4wszD.js";import"./useTranslation-CvrIsu5J.js";import"./chevrons-right-CJv0dtBk.js";import"./chevron-left-BzNpsHi3.js";import"./chevron-right-Crb5J5is.js";import"./index-kdhZXkJ6.js";import"./index-2ma4wKeH.js";import"./index-BxjuC8lT.js";import"./index-DmV6dYil.js";import"./index-CwVL2OWv.js";import"./file-text-CX93EaXs.js";import"./index-jB62LW7q.js";import"./index-ByhRK_9F.js";const{expect:i,userEvent:p,within:m}=__STORYBOOK_MODULE_TEST__,c=Array.from({length:24},(t,e)=>`Line ${e+1}: preserve the note's **meaning** and formatting.`).join(`

`),Y={title:"Components/Markdown/Note Markdown",id:"components-data-display-note-markdown",component:s,tags:["autodocs"],args:{markdown:c,lines:3,showExpandButton:!0,showTooltip:!1},argTypes:{markdown:{control:"text"},lines:{control:{type:"number",min:1,max:20}},showExpandButton:{control:"boolean"},showTooltip:{control:"boolean"},className:{control:"text"}},parameters:{docs:{description:{component:"TruncatedMarkdown is the existing note/list preview renderer. markdown supplies content; omitting lines renders it in full. Positive lines clamp the preview, showExpandButton exposes Read more/Show less only when truncatable, and showTooltip enables the current tooltip treatment. The implementation caps collapsed source lines and routes tables through paginated MarkdownTable rather than rendering thousands of hidden rows. It supports its existing sanitized HTML and document-mention handling. Hosts own document-preview requests and use the full renderer in reading contexts; a clipped preview is not a replacement for the source content."}}},render:t=>a.jsx("div",{className:"pf-story-truncated-markdown-preview",children:a.jsx(s,{...t})})},n={},o={args:{markdown:`## Product note

This **full note** is not clamped.

- One requirement
- Another requirement`,lines:void 0,showExpandButton:!1}},r={play:async({canvasElement:t})=>{const e=m(t);await p.click(await e.findByRole("button",{name:/read more/i})),await i(e.getByText(/Line 24:/)).toBeVisible(),await p.click(e.getByRole("button",{name:/show less/i})),await i(e.queryByText(/Line 24:/)).not.toBeInTheDocument()}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    markdown: "## Product note\\n\\nThis **full note** is not clamped.\\n\\n- One requirement\\n- Another requirement",
    lines: undefined,
    showExpandButton: false
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(await canvas.findByRole("button", {
      name: /read more/i
    }));
    await expect(canvas.getByText(/Line 24:/)).toBeVisible();
    await userEvent.click(canvas.getByRole("button", {
      name: /show less/i
    }));
    await expect(canvas.queryByText(/Line 24:/)).not.toBeInTheDocument();
  }
}`,...r.parameters?.docs?.source}}};const $=["Playground","Full","ExpandAndCollapse"];export{r as ExpandAndCollapse,o as Full,n as Playground,$ as __namedExportsOrder,Y as default};
