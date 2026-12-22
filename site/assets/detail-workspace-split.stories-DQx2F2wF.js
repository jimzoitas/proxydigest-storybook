import{j as i}from"./iframe-6aJQYJQo.js";import{D as n}from"./detail-workspace-split-DUmW-0WB.js";import{T as p}from"./text-BW9qojpI.js";import{I as m}from"./input-BDJRQqx-.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-C9RagInz.js";import"./react-resizable-panels.browser-BuANrMpG.js";import"./use-mobile-viewport-dx3MJPFX.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-dEuXFAeI.js";import"./createLucideIcon-CQ1q-0TN.js";import"./tooltip-DKI7ZNxy.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-B1V-ZB4z.js";import"./ReactStore-B2UhPhl0.js";import"./index-BA9BZhRu.js";import"./index-C-S8KWs4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BhGAxPkM.js";import"./useIsoLayoutEffect-C6PZb8P5.js";import"./useRenderElement-D7et4dL4.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DZENkl8T.js";import"./with-selector-BBzbTPyh.js";import"./FloatingRootStore-si7KNqLd.js";import"./useOpenChangeComplete-CdjPkcCj.js";import"./useAnimationFrame-irYD2pR_.js";import"./useOnMount-DDC98N_5.js";import"./useTimeout-B5lX-Yg8.js";import"./useTransitionStatus-jtUCUGUd.js";import"./store-Cx75Au8_.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DDHfkRFG.js";import"./useBaseUiId-DPksKcA3.js";import"./safePolygon-DQXZAMnf.js";import"./useFocus-BCGfL4dg.js";import"./usePopupHandleStore-BOLiAcdV.js";import"./FloatingPortalLite-BBW5V3zU.js";import"./usePositioner-BjDsCLNo.js";import"./DirectionContext-Dc_f6m_M.js";import"./useRender-DliBtbqm.js";/* empty css                    */import"./Input-DKyjsUJH.js";import"./useSetFieldFocused-CMJhTheE.js";import"./useValueChanged-DHlkswCE.js";const{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,pe={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:n,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:i.jsx(m,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:i.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},o={args:{density:"dense"},decorators:[e=>i.jsx("div",{className:"pf-detail-split-story-narrow",children:i.jsx(e,{})})],play:async({canvasElement:e})=>{const a=c(e);await s(a.getByLabelText("Recipe draft")).toBeVisible(),await s(a.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await s(a.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    density: "dense"
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    density: "dense"
  },
  decorators: [Story => <div className="pf-detail-split-story-narrow">
        <Story />
      </div>],
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByLabelText("Recipe draft")).toBeVisible();
    await expect(canvas.getByText("Combine the ingredients.")).toBeVisible();
    // Portable stories have no layout engine. Browsers apply the dense container query.
    if (canvasElement.getBoundingClientRect().width > 0) {
      await expect(canvas.queryByRole("separator")).not.toBeInTheDocument();
    }
  }
}`,...o.parameters?.docs?.source}}};const me=["Standard","Dense","DenseInNarrowRegion"];export{r as Dense,o as DenseInNarrowRegion,t as Standard,me as __namedExportsOrder,pe as default};
