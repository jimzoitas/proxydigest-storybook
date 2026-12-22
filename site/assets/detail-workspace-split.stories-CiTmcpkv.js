import{j as i}from"./iframe-C9kyDLak.js";import{D as n}from"./detail-workspace-split-CrA5ye4F.js";import{T as p}from"./text-CfSya9Ly.js";import{I as m}from"./input-CDHP1pL_.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-DpDMCSHi.js";import"./react-resizable-panels.browser-DUwRhEmd.js";import"./use-mobile-viewport-CoB4bich.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-ByLr4d9V.js";import"./createLucideIcon-BILgxSsM.js";import"./tooltip-Cott1CeS.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BLACu6P5.js";import"./ReactStore-CelJSSQw.js";import"./index-DocPYfrI.js";import"./index-BJjGHOi-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-wLgSaeYG.js";import"./useIsoLayoutEffect-BRJ0hqLr.js";import"./useRenderElement-BV_AmwIZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-IuvzVBar.js";import"./with-selector--gA9x6SI.js";import"./FloatingRootStore-Dpaq3YOZ.js";import"./useOpenChangeComplete-BQMJpK2g.js";import"./useAnimationFrame-F7KqrRKg.js";import"./useOnMount-C6c1ulyM.js";import"./useTimeout-UlYdhenw.js";import"./useTransitionStatus-cpNJ4szW.js";import"./store-B0yV-_UQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Boe7ZaRZ.js";import"./useBaseUiId-8DMnT8Xl.js";import"./safePolygon-BM8XI0bK.js";import"./useFocus-5Jw0WjqY.js";import"./usePopupHandleStore-BGYINiFi.js";import"./FloatingPortalLite-BYNWCx72.js";import"./usePositioner-DjPWyEAe.js";import"./DirectionContext-DpBnrGfh.js";import"./useRender-CmXNS3QQ.js";/* empty css                    */import"./Input-RqC7Veft.js";import"./useSetFieldFocused-Cstv9Z8j.js";import"./useValueChanged-SpsJ_4E-.js";const{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,pe={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:n,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:i.jsx(m,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:i.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},o={args:{density:"dense"},decorators:[e=>i.jsx("div",{className:"pf-detail-split-story-narrow",children:i.jsx(e,{})})],play:async({canvasElement:e})=>{const a=c(e);await s(a.getByLabelText("Recipe draft")).toBeVisible(),await s(a.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await s(a.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
