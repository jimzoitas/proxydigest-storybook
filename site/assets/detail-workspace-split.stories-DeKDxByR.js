import{j as i}from"./iframe-DZlfZxgh.js";import{D as n}from"./detail-workspace-split-DHo3eU3S.js";import{T as p}from"./text-a0GiLEpS.js";import{I as m}from"./input-fzI3xqP0.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-DhkUMMr3.js";import"./react-resizable-panels.browser-kGcjtOoG.js";import"./use-mobile-viewport-CdFAsjvt.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-B1sXiR5x.js";import"./createLucideIcon-DvlpatdI.js";import"./tooltip-DKq6Z9T2.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BZzOQAt-.js";import"./ReactStore-CXBogrOo.js";import"./index-rqOjVtDJ.js";import"./index-BWr3JY0l.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-QSjOkyVD.js";import"./useIsoLayoutEffect--hULFuDm.js";import"./useRenderElement-BatM94ws.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BIQakX7N.js";import"./with-selector-f2NV4ki9.js";import"./FloatingRootStore-l7P0TtTF.js";import"./useOpenChangeComplete-DDzNAQ3G.js";import"./useAnimationFrame-DWW5D_6g.js";import"./useOnMount-1wlILWuH.js";import"./useTimeout-BZrRLMR1.js";import"./useTransitionStatus-CAl2Hdxo.js";import"./store-CLV0Y5XP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-D5ESP1Wr.js";import"./useBaseUiId-CWs3DqZB.js";import"./safePolygon-CgSLW6QN.js";import"./useFocus-B3Lu5daF.js";import"./usePopupHandleStore-CBnUUYIH.js";import"./FloatingPortalLite-Dt1FY6Jm.js";import"./usePositioner-zYdhqnYo.js";import"./DirectionContext-DfkWVFdp.js";import"./useRender-BCDGkYrN.js";/* empty css                    */import"./Input-DMhLd5IK.js";import"./useSetFieldFocused-BEyKBp-s.js";import"./useValueChanged-CSyC_kyA.js";const{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,pe={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:n,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:i.jsx(m,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:i.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},o={args:{density:"dense"},decorators:[e=>i.jsx("div",{className:"pf-detail-split-story-narrow",children:i.jsx(e,{})})],play:async({canvasElement:e})=>{const a=c(e);await s(a.getByLabelText("Recipe draft")).toBeVisible(),await s(a.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await s(a.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
