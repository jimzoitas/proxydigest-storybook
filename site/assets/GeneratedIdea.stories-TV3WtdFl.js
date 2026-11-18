import{r as A,j as m}from"./iframe-DtSphGVc.js";import{G as h}from"./GeneratedIdeaDisplay-rpFi8puR.js";import"./preload-helper-PPVm8Dsz.js";import"./button-fZ8R-AvC.js";import"./Indicator-Bp04mC6S.js";import"./loader-circle-CKvt71yS.js";import"./types-BtVgDmVp.js";import"./IdeaDetailView-DNDBzUSI.js";import"./tabs-BIq0wmW4.js";import"./dropdown-menu-A5VXVQeg.js";import"./menu-DdGXGi9E.js";import"./Separator-zO4vqkbE.js";import"./stringifyLocale-BMPUsiav.js";import"./input-DyU61ZsC.js";import"./chevron-right-BQGQi5Mt.js";import"./circle-Vcizducv.js";import"./ai-markdown-iJxvX6uD.js";/* empty css                 */import"./marked.esm-B5D8JARp.js";import"./table-cell-sizing-BpjdMkg_.js";import"./source-basic-BIq5BLHB.js";import"./source-DrT1hcSP.js";import"./hover-card-NRVlLetE.js";import"./code-block-CuNiT3VK.js";import"./index-8G61PpGJ.js";import"./index-D-ztsl9H.js";import"./index-DvSYqWqb.js";import"./index-BNOX--ns.js";import"./collapsible-BSLT47gP.js";import"./useCollapsiblePanel-DXBRTza6.js";import"./aiAssistant.selectors-Ds7J7NY4.js";import"./toast-CQT2pMg6.js";import"./trackPosthogEvent-CIJM7kpD.js";import"./Text-DDBllPkk.js";import"./SecondaryNavigation-CWHSmUYy.js";import"./ExpandableTextTrigger-LpqP7O3o.js";import"./ellipsis-DnkWcaIX.js";import"./plus-B8P7xvWe.js";import"./panel-left-close-DPVB5O0o.js";import"./search-field-DZVst60G.js";import"./index.module-DhLSCc3a.js";import"./checkbox-DKGlpd5l.js";import"./minus-BGao5gPV.js";import"./dialog-BC8ikXUj.js";import"./overlay-dialog-C1iZUqKV.js";import"./use-mobile-1tRm5BE4.js";import"./separator-BwdFwkiw.js";import"./sheet-XDjP6Zxs.js";import"./skeleton-DVv_kbQS.js";import"./panel-left-C0w_LBUY.js";import"./resizable-dSlb91lb.js";import"./grip-vertical-RluI_O8_.js";import"./panel-left-open-CAu8nQiH.js";import"./link-BNbULD7h.js";import"./GradientButton-Bv51HFrV.js";import"./input-field-C3aWemRa.js";import"./number-field-BFJNFOZT.js";import"./GradientIcon-t3oMB4M_.js";import"./InfoAlert-DiU8Jp_-.js";import"./circle-x-vWSCmQWG.js";import"./circle-check-big-B8uilyJ9.js";import"./triangle-alert-ChMz1PIz.js";import"./info-CL2aBsV6.js";import"./EmptyState-DXhSJuUw.js";import"./StatusIndicator-Bo3bKUpn.js";import"./proxy-ai-A1bWLe4u.js";import"./QuickActionCard-B0wSpKEK.js";import"./badge-DMHfI2ir.js";import"./AIComposer-C4vLsv_b.js";import"./message-square-Ch9vIuZD.js";import"./layers-DWDYP9TM.js";import"./prompt-input-Ppo2LqLj.js";import"./textarea-BpsJnVJj.js";import"./file-upload-DLZInfkA.js";import"./composed-typography-C2xltl5H.js";import"./arrow-up-right-6z7sDYWT.js";import"./sparkles-CQT1l3Kh.js";import"./square-BJ5BMcfW.js";import"./arrow-up-4Y74wRAZ.js";import"./book-open-CX5GgdvW.js";import"./book-DZpU9TdD.js";import"./sticky-note-Ba09Lht9.js";import"./download-CIjlBQSv.js";import"./trash-BTIm6WvS.js";import"./save-B98hQ_1r.js";const{expect:l,fn:k,userEvent:v,within:y}=__STORYBOOK_MODULE_TEST__,u={id:"idea-local-1",title:"Oat protein breakfast drink",content:{summary:"A smooth oat drink with plant protein.",consumer_insight:"Busy mornings call for convenient breakfasts.",product_concept:"Single-serve oat beverage with cocoa and pea protein."}};function x({state:e,showClose:t,onAction:o,populatedOverview:g=!1}){const[b,f]=A.useState("No action"),n=w=>{f(w),o(w)};return m.jsxs("div",{className:"pf-story-ai-assistant-generated-idea-frame",children:[m.jsx("output",{"aria-label":"Idea action",children:b}),m.jsx(h,{idea:e==="empty"?null:g?{...u,content:{...u.content,brief_deconstruction:`## Product brief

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
