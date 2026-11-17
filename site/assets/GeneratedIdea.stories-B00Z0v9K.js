import{r as A,j as m}from"./iframe-BUYvqojb.js";import{G as h}from"./GeneratedIdeaDisplay-ugN488xY.js";import"./preload-helper-PPVm8Dsz.js";import"./button-E1P9U0l7.js";import"./Indicator-s8N6TCvb.js";import"./loader-circle-DGnXu8Am.js";import"./types-BtVgDmVp.js";import"./IdeaDetailView-MTdFH1gg.js";import"./tabs-B3GEtSng.js";import"./dropdown-menu-C98lbUqj.js";import"./menu-CRzVkpHX.js";import"./Separator-QYl7fCgp.js";import"./stringifyLocale-BMPUsiav.js";import"./input-hpi2s7KK.js";import"./chevron-right-Bp52iU-K.js";import"./circle-BUHAxp54.js";import"./ai-markdown-DYnIWMjB.js";/* empty css                 */import"./marked.esm-B5D8JARp.js";import"./table-cell-sizing-JOxV4Up8.js";import"./source-basic-Bj0Yuqr6.js";import"./source-CNHETARC.js";import"./hover-card-C1imsuhx.js";import"./code-block-SD4wU7Im.js";import"./index-8G61PpGJ.js";import"./index-D-ztsl9H.js";import"./index-ByxjJ2iL.js";import"./index-CRQ1w2x3.js";import"./collapsible-DzpN9VOt.js";import"./useCollapsiblePanel-DgktAVh1.js";import"./aiAssistant.selectors-C4zYpoFq.js";import"./toast-BTQCIplX.js";import"./trackPosthogEvent-BPXpKr3I.js";import"./Text-C0MHWR1N.js";import"./SecondaryNavigation-DWuSJqRH.js";import"./ExpandableTextTrigger-UFE-JrRd.js";import"./ellipsis-Ed3Q4w1e.js";import"./plus-BMhHet3E.js";import"./panel-left-close-BKKRWnw9.js";import"./search-field-DJuMOTnx.js";import"./index.module-Qu6aMwLF.js";import"./checkbox-CUwwtwtS.js";import"./minus-BrWs8s8L.js";import"./dialog-CUkse23B.js";import"./overlay-dialog-DlAH9sob.js";import"./use-mobile-9YnURjwY.js";import"./separator-Dwk_2pS2.js";import"./sheet-BjvXOhzX.js";import"./skeleton-svpF5_iz.js";import"./panel-left-BBhoObVs.js";import"./resizable-kPIzhQqZ.js";import"./grip-vertical-DvDEcdFd.js";import"./panel-left-open-BBnThybZ.js";import"./link-BKB4ZxWr.js";import"./GradientButton-Br1a2ete.js";import"./input-field-m7pG2QA9.js";import"./number-field-BUX7ZIOF.js";import"./GradientIcon-BS3FLoDQ.js";import"./InfoAlert-CEJ9YGjJ.js";import"./circle-x-eCKVQOUX.js";import"./circle-check-big-BVtgRX8w.js";import"./triangle-alert-DcNDE-9R.js";import"./info-C0ASPgRd.js";import"./EmptyState-Cybye966.js";import"./StatusIndicator-Ch1uPuD9.js";import"./proxy-ai-BQbBiqH7.js";import"./QuickActionCard-Ciqip4KC.js";import"./badge-Cx_pE7N0.js";import"./AIComposer-YtgNQGEx.js";import"./message-square-D4noYE_t.js";import"./layers-CZD6EF1G.js";import"./prompt-input-Drr14PkY.js";import"./textarea-BfG51GQj.js";import"./file-upload-DXZy2fgy.js";import"./composed-typography-CteEaQGM.js";import"./arrow-up-right-CdLcjPfD.js";import"./sparkles-BTWPUFRp.js";import"./square-Cn5Yewdx.js";import"./arrow-up-CulU8AR7.js";import"./book-open-ByZDKZZ8.js";import"./book-o2efcHVa.js";import"./sticky-note-CvrDi2tX.js";import"./download-DTJ9-Xve.js";import"./trash-z-2AbWQ_.js";import"./save-Djw_Xs2K.js";const{expect:l,fn:k,userEvent:v,within:y}=__STORYBOOK_MODULE_TEST__,u={id:"idea-local-1",title:"Oat protein breakfast drink",content:{summary:"A smooth oat drink with plant protein.",consumer_insight:"Busy mornings call for convenient breakfasts.",product_concept:"Single-serve oat beverage with cocoa and pea protein."}};function x({state:e,showClose:t,onAction:o,populatedOverview:g=!1}){const[b,f]=A.useState("No action"),n=w=>{f(w),o(w)};return m.jsxs("div",{className:"pf-story-ai-assistant-generated-idea-frame",children:[m.jsx("output",{"aria-label":"Idea action",children:b}),m.jsx(h,{idea:e==="empty"?null:g?{...u,content:{...u.content,brief_deconstruction:`## Product brief

A smooth, single-serve oat breakfast drink with plant protein. Balance a creamy texture, cocoa flavour and convenient preparation.`}}:u,showClose:t,onClose:()=>n("close"),onDownload:()=>n("download"),onSave:e==="generated"?()=>n("save"):void 0,onDelete:e==="saved"?()=>n("delete"):void 0})]})}const tt={title:"Patterns/ProxyAI/Generated idea output",id:"patterns-ai-generated-idea-output",component:x,subcomponents:{GeneratedIdeaDisplay:h},tags:["autodocs"],args:{state:"generated",showClose:!0,onAction:k()},argTypes:{state:{control:"inline-radio",options:["generated","saved","empty"]},showClose:{control:"boolean"},onAction:{control:!1}},parameters:{layout:"fullscreen",docs:{description:{component:"The production GeneratedIdeaDisplay composes IdeaDetailView and buildIdeaTabs. Use it for a generated idea or a saved Idea payload. The content field controls the actual tabs; Overview and All sections are built by the production adapter. The state control chooses representative data and callback availability rather than inventing a new component variant.\n\n### API and host responsibilities\n`idea` accepts an LLMGeneratedIdea, saved Idea, null or undefined. `onClose` is required; `showClose` defaults true. Optional onSave and onDelete determine action presence. onDownload is optional but the download button currently remains visible; provide the callback whenever download is offered. Callbacks carry no payload: the host closes, exports, saves or deletes the current idea. This example only reports callbacks and never persists data.\n\n### Anatomy, states and accessibility\nThe header contains title, pre-actions (save/delete), download and optional close; the body contains the real section tabs and Markdown content. Keep tab keyboard handling, focus and names from the shared controls. Null content uses the actual empty composition. The generated and saved variants deliberately keep their different available actions."}}}},r={args:{populatedOverview:!0},play:async({canvasElement:e})=>{await l(await y(e).findByText("Product brief")).toBeVisible()}},i={play:async({canvasElement:e,args:t})=>{const o=y(e);await v.click(o.getByRole("button",{name:"Save"})),await l(t.onAction).toHaveBeenCalledWith("save"),await v.click(o.getByRole("button",{name:/Download/})),await l(t.onAction).toHaveBeenCalledWith("download")}},s={args:{state:"saved"},play:async({canvasElement:e,args:t})=>{await v.click(y(e).getByRole("button",{name:"Delete"})),await l(t.onAction).toHaveBeenCalledWith("delete")}},p={args:{state:"empty"}},c={args:{showClose:!1}},d={parameters:{docs:{description:{story:"Actual IdeaDetailView header actions, content-derived tablist and selected Markdown panel. No second rendering implementation is maintained."}}}},a={args:{populatedOverview:!0}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    populatedOverview: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByText("Product brief")).toBeVisible();
  }
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Save"
    }));
    await expect(args.onAction).toHaveBeenCalledWith("save");
    await userEvent.click(canvas.getByRole("button", {
      name: /Download/
    }));
    await expect(args.onAction).toHaveBeenCalledWith("download");
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    state: "saved"
  },
  play: async ({
    canvasElement,
    args
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "Delete"
    }));
    await expect(args.onAction).toHaveBeenCalledWith("delete");
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    state: "empty"
  }
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    showClose: false
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Actual IdeaDetailView header actions, content-derived tablist and selected Markdown panel. No second rendering implementation is maintained."
      }
    }
  }
}`,...d.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    populatedOverview: true
  }
}`,...a.parameters?.docs?.source},description:{story:"Populated source section for the real default Overview tab.",...a.parameters?.docs?.description}}};const at=["Playground","SaveAndDownload","Saved","Empty","NoClose","Anatomy","AnatomyPopulated"];export{d as Anatomy,a as AnatomyPopulated,p as Empty,c as NoClose,r as Playground,i as SaveAndDownload,s as Saved,at as __namedExportsOrder,tt as default};
