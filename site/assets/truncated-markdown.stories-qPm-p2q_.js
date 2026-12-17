import{j as a}from"./iframe-CSwKCiWt.js";import{T as s}from"./truncated-markdown-CDOq7SPX.js";import"./preload-helper-PPVm8Dsz.js";import"./button-4EPexUOk.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DRVc6_wo.js";import"./useRender-s_W4wpPB.js";import"./useRenderElement-kaOlvAuP.js";import"./Indicator-C7IwzMrO.js";import"./cn-a2cGjBH1.js";import"./Button-DVwk6l0-.js";import"./useButton-Dt-HHOtk.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-B70VYaf3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DsPy03Kv.js";import"./createLucideIcon-BZC9mEID.js";import"./encodeBlobUrl-FLx_wV7M.js";import"./markdown-segments-D3kC_33p.js";import"./markdown-table-T3yAO275.js";import"./table-cell-sizing-quHNRlmD.js";import"./constants-_pE4wszD.js";import"./useTranslation-CLMz5yAZ.js";import"./chevrons-right-Bg-s1ECR.js";import"./chevron-left-Buutojd2.js";import"./chevron-right-BXDKEnGD.js";import"./index-Bp7xhvMO.js";import"./index-2ma4wKeH.js";import"./index-Df_tzK4w.js";import"./index-DH6ral8c.js";import"./index-DkKPD0Qc.js";import"./file-text-DWq9JNbe.js";import"./index-Dm0k-yRN.js";import"./index-ByhRK_9F.js";const{expect:i,userEvent:p,within:m}=__STORYBOOK_MODULE_TEST__,c=Array.from({length:24},(t,e)=>`Line ${e+1}: preserve the note's **meaning** and formatting.`).join(`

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
