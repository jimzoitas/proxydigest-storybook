import{j as i}from"./iframe-LvhQ-Ljz.js";import{D as n}from"./detail-workspace-split-0bvI1Fcs.js";import{T as p}from"./text-BoCousis.js";import{I as m}from"./input-CUc4A2g2.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-EuDvVnCa.js";import"./react-resizable-panels.browser-4-fvARx2.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-DR0gXEjm.js";import"./createLucideIcon-C_HGOirT.js";import"./tooltip-C36Met26.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-D9Y8hDAG.js";import"./ReactStore-BamzmmU8.js";import"./index-BVSZ3BIk.js";import"./index-BmX17Zaj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DjyAcbdF.js";import"./useIsoLayoutEffect-CdD0lDKr.js";import"./useRenderElement-DWUvH-Wq.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-s0iSb3EB.js";import"./with-selector-TaRwhdYY.js";import"./FloatingRootStore-DjIRDxQS.js";import"./useOpenChangeComplete-33QetNxe.js";import"./useAnimationFrame-Dxj_AVRJ.js";import"./useOnMount-Dbjru2o-.js";import"./useTimeout-Csaq6gQA.js";import"./useTransitionStatus-DXd6SBNQ.js";import"./store-Cb8Jm9dM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CkF8og6z.js";import"./useBaseUiId-BjE6VLrH.js";import"./safePolygon-DF_QhJsj.js";import"./useFocus-DfnBcW_L.js";import"./usePopupHandleStore-Bm8BgKB-.js";import"./FloatingPortalLite-CLX1gsVW.js";import"./usePositioner-BnvtDyD_.js";import"./DirectionContext-DLF9lphr.js";import"./useRender-DAlI6t-g.js";/* empty css                    */import"./Input-B0n6ugF_.js";import"./useSetFieldFocused-CRl26_sa.js";import"./useValueChanged-BBBvr8R_.js";const{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,ne={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:n,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:i.jsx(m,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:i.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},o={args:{density:"dense"},decorators:[e=>i.jsx("div",{className:"pf-detail-split-story-narrow",children:i.jsx(e,{})})],play:async({canvasElement:e})=>{const a=c(e);await s(a.getByLabelText("Recipe draft")).toBeVisible(),await s(a.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await s(a.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const pe=["Standard","Dense","DenseInNarrowRegion"];export{r as Dense,o as DenseInNarrowRegion,t as Standard,pe as __namedExportsOrder,ne as default};
