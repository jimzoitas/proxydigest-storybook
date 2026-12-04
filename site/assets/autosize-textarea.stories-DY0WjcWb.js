import{j as r,r as l}from"./iframe-Drn7hyHy.js";import{i as h}from"./input-size-control-C8P5JH2F.js";import{A as f}from"./textarea-autosize-BA4jJe9h.js";import{B as b}from"./button-BE1htXVo.js";import{C as y}from"./check-B47YBhLt.js";import{S as v}from"./search-DfTYP7Vp.js";import"./preload-helper-PPVm8Dsz.js";import"./input-sizes-XwbgYqup.js";/* empty css                    */import"./numeric-defaults-DiayYBSE.js";import"./use-group-length-BOh_F-CN.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./field-presentation-DML2JP5t.js";import"./index-B8k91cqS.js";import"./slot-C2We7RL-.js";import"./useRender-B4gyvpTx.js";import"./useRenderElement-Bg0k3Fo8.js";import"./Indicator-DvZQM9Al.js";import"./Button-BMkS5wRI.js";import"./useButton-DlXV7hyX.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BxfORxBT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BqnJySvv.js";import"./createLucideIcon-pBB3pTSO.js";const{expect:s,userEvent:c,within:p}=__STORYBOOK_MODULE_TEST__;function w({draft:t,error:e,errorMessage:d,...u}){const[x,m]=l.useState(t);return l.useEffect(()=>m(t),[t]),r.jsxs("div",{className:"pf-story-autosize-textarea-preview",children:[r.jsx(f,{...u,error:typeof e=="string"?e:e?d||!0:!1,value:x,onChange:g=>m(g.target.value)}),r.jsx(b,{variant:"outline",onClick:()=>m(t),children:"Reset example"})]})}const J={title:"Components/Inputs/Autosize Textarea",id:"components-inputs-selection-autosize-textarea",component:w,tags:["autodocs"],args:{label:"Prompt draft",labelPosition:"top",error:!1,errorMessage:"Review this field.",readOnly:!1,controlSize:"medium",draft:"",maxHeight:180,maxChars:100,disabled:!1},argTypes:{label:{type:"string",control:"text"},labelPosition:{type:"string",control:"inline-radio",options:["top","left","hidden"]},prefixAdornment:{type:"string",control:"inline-radio",options:["none","text","icon"],mapping:{none:void 0,text:"USD",icon:r.jsx(v,{"aria-hidden":"true"})},description:"Decorative prefix. Numerical prefix formatting remains a separate option."},suffixAdornment:{type:"string",control:"inline-radio",options:["none","text","icon"],mapping:{none:void 0,text:"kg",icon:r.jsx(y,{"aria-hidden":"true"})},description:"Decorative suffix. Numerical suffix formatting remains a separate option."},error:{type:"boolean",control:"boolean"},errorMessage:{type:"string",control:"text",if:{arg:"error",eq:!0},description:"Visible error message; empty keeps the invalid state without a message."},readOnly:{type:"boolean",control:"boolean"},controlSize:h,draft:{control:"text"},minHeight:{control:"number"},maxHeight:{control:"number"},maxChars:{control:"number"},disabled:{type:"boolean",control:"boolean"}},parameters:{docs:{description:{component:"AutosizeTextarea accepts native textarea props plus minHeight, maxHeight and maxChars. A controlled value/onChange keeps the counter current; the imperative ref exposes textArea/minHeight/maxHeight. maxChars is a warning threshold, **not a strict maximum**: the native maxlength is maxChars+5 so the over-limit state can appear. Host code must validate before submitting and provide a label. Draft seeds and Reset are fixture controls; actual geometry on content/viewport changes needs browser verification. Size sets the initial field height. The field grows with the draft, within the supplied bounds."}}}},a={play:async({canvasElement:t})=>{const e=p(t);await c.type(e.getByRole("textbox",{name:"Prompt draft"}),"Local draft"),await s(e.getByText("11 / 100")).toBeVisible(),await c.click(e.getByRole("button",{name:"Reset example"})),await s(e.getByRole("textbox",{name:"Prompt draft"})).toHaveValue("")}},o={args:{draft:`First requirement
Second requirement
Third requirement
Fourth requirement`}},n={args:{maxChars:10,draft:"Twelve chars"},play:async({canvasElement:t})=>{const e=p(t);await s(e.getByText("12 / 10")).toBeVisible(),await s(e.getByRole("textbox",{name:"Prompt draft"})).toHaveAttribute("maxlength","15")}},i={args:{draft:"Read-only while disabled",disabled:!0}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.type(c.getByRole("textbox", {
      name: "Prompt draft"
    }), "Local draft");
    await expect(c.getByText("11 / 100")).toBeVisible();
    await userEvent.click(c.getByRole("button", {
      name: "Reset example"
    }));
    await expect(c.getByRole("textbox", {
      name: "Prompt draft"
    })).toHaveValue("");
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    draft: "First requirement\\nSecond requirement\\nThird requirement\\nFourth requirement"
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    maxChars: 10,
    draft: "Twelve chars"
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await expect(c.getByText("12 / 10")).toBeVisible();
    await expect(c.getByRole("textbox", {
      name: "Prompt draft"
    })).toHaveAttribute("maxlength", "15");
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    draft: "Read-only while disabled",
    disabled: true
  }
}`,...i.parameters?.docs?.source}}};const Q=["Playground","Multiline","OverLimit","Disabled"];export{i as Disabled,o as Multiline,n as OverLimit,a as Playground,Q as __namedExportsOrder,J as default};
