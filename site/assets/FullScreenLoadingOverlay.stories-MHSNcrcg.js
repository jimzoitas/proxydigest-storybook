import{j as o,r as i}from"./iframe-DLNFL_o8.js";/* empty css                      */import{B as c}from"./button-Bk-Jk3T9.js";import{F as m}from"./FullScreenLoadingOverlay-Dyrn-_s8.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-0I2QiHkm.js";import"./useRender-ClNN4CTJ.js";import"./useRenderElement-DQHwk9OL.js";import"./Indicator-5JH709Kl.js";import"./cn-a2cGjBH1.js";import"./Button-Zfity1S6.js";import"./useButton-pbsDKlJO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DylZTG0L.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Be7EBphC.js";import"./createLucideIcon-Hj_18kPi.js";import"./numeric-defaults-BpAJhb5R.js";const{expect:l,userEvent:p,within:d}=__STORYBOOK_MODULE_TEST__;function u(e){const[t,s]=i.useState(e.open);return i.useEffect(()=>s(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsxs("div",{className:"pf-story-actions",children:[o.jsx(c,{onClick:()=>s(!0),children:"Show overlay"}),o.jsx(c,{variant:"outline",onClick:()=>s(!1),children:"Finish local operation"})]}),o.jsxs("div",{style:{position:"relative",transform:"translateZ(0)",height:340,overflow:"hidden"},children:[o.jsx("p",{children:"Bounded application area"}),o.jsx(m,{...e,open:t})]})]})}const M={title:"Patterns/Loading Overlay",component:m,tags:["autodocs"],args:{open:!1,message:"Preparing your recipe",subMessage:"This example makes no network request."},argTypes:{open:{control:"boolean"},message:{control:"text"},subMessage:{control:"text"}},parameters:{docs:{description:{component:"Actual full-screen loading overlay, bounded only by the story's transformed frame. open controls rendering, message names its dialog, subMessage gives supporting context. The host owns operation completion and visibility. This source is a visual blocking overlay: it does not implement a focus trap or make background content inert. Supply a nonempty message, coordinate focus/background interaction at the host, and do not treat this specimen as a complete accessible modal primitive. Local controls remain outside the bounded frame so the experiment can be ended."}}},render:e=>o.jsx(u,{...e})},a={},n={args:{open:!0},parameters:{docs:{story:{inline:!1,height:460}}}},r={play:async({canvasElement:e})=>{const t=d(e);await p.click(t.getByRole("button",{name:"Show overlay"})),await l(t.getByRole("dialog",{name:"Preparing your recipe"})).toBeVisible(),await p.click(t.getByRole("button",{name:"Finish local operation"})),await l(t.queryByRole("dialog")).not.toBeInTheDocument()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        height: 460
      }
    }
  }
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Show overlay"
    }));
    await expect(canvas.getByRole("dialog", {
      name: "Preparing your recipe"
    })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", {
      name: "Finish local operation"
    }));
    await expect(canvas.queryByRole("dialog")).not.toBeInTheDocument();
  }
}`,...r.parameters?.docs?.source}}};const V=["Playground","Visible","LocalLifecycle"];export{r as LocalLifecycle,a as Playground,n as Visible,V as __namedExportsOrder,M as default};
