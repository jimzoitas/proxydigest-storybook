import{j as a}from"./iframe-Cm8XDXTZ.js";import{T as s}from"./truncated-markdown-bwN8AWqV.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BplgiA2a.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-3deyUbQF.js";import"./useRender-4GSQzabl.js";import"./useRenderElement-D7iaB06C.js";import"./Indicator-REpy4HqM.js";import"./cn-a2cGjBH1.js";import"./Button-DZ_CYnzd.js";import"./useButton-C-4nx-XH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CndzBRSb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BUcpWBb6.js";import"./createLucideIcon-By-PM0Zb.js";import"./encodeBlobUrl-FLx_wV7M.js";import"./markdown-segments-CtWp2q4L.js";import"./markdown-table-BRC6Bwf1.js";import"./table-cell-sizing-quHNRlmD.js";import"./constants-_pE4wszD.js";import"./useTranslation-CekVV8LK.js";import"./chevrons-right-CFp-r0lQ.js";import"./chevron-left-CdX1JvxY.js";import"./chevron-right-Dy3nIwns.js";import"./index-CUf1f8Yi.js";import"./index-2ma4wKeH.js";import"./index-nr2TOmEY.js";import"./index-316G9KSM.js";import"./index-CfxTaUhc.js";import"./file-text-BoOQkrlx.js";import"./index-BbDWLaOQ.js";import"./index-ByhRK_9F.js";const{expect:i,userEvent:p,within:m}=__STORYBOOK_MODULE_TEST__,c=Array.from({length:24},(t,e)=>`Line ${e+1}: preserve the note's **meaning** and formatting.`).join(`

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
