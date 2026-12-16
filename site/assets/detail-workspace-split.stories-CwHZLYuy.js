import{j as i}from"./iframe-Ya_vcUmk.js";import{D as n}from"./detail-workspace-split-htGOuifd.js";import{T as p}from"./text-B1PeCJha.js";import{I as m}from"./input-Dv3hQoEG.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-D2hgrcVP.js";import"./react-resizable-panels.browser-D3WyJa4Q.js";import"./use-mobile-viewport-CMctul9v.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-DfYhsHzh.js";import"./createLucideIcon-CWjHGvYt.js";import"./tooltip-C52g_ILZ.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-MeZ-ae_L.js";import"./ReactStore-BhpIo3Sj.js";import"./index-DjOr2QdZ.js";import"./index-Dgvhklnp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DOEiWc_O.js";import"./useIsoLayoutEffect--R5XHbDZ.js";import"./useRenderElement-C-I9Z3tt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-N3Mmt8A9.js";import"./with-selector-msyGDUf0.js";import"./FloatingRootStore-Bas10pgL.js";import"./useOpenChangeComplete-D7RLND33.js";import"./useAnimationFrame-ndeDWlh5.js";import"./useOnMount-UicvDORD.js";import"./useTimeout-DM3I7ecW.js";import"./useTransitionStatus-DfuGUkj1.js";import"./store-BC6xTmIc.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DeD2djN5.js";import"./useBaseUiId-DGLyPiXd.js";import"./safePolygon-By6qnFDQ.js";import"./useFocus-BdDb0Cw5.js";import"./usePopupHandleStore-1-wFQ6yE.js";import"./FloatingPortalLite-D2Yr6Wnj.js";import"./usePositioner-xZvSqoj0.js";import"./DirectionContext-CPrT62Ys.js";import"./useRender-C3DGzulm.js";/* empty css                    */import"./Input-Ch6pGh96.js";import"./useSetFieldFocused-CYfzegrP.js";import"./useValueChanged-C7Se2VIl.js";const{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,pe={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:n,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:i.jsx(m,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:i.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},o={args:{density:"dense"},decorators:[e=>i.jsx("div",{className:"pf-detail-split-story-narrow",children:i.jsx(e,{})})],play:async({canvasElement:e})=>{const a=c(e);await s(a.getByLabelText("Recipe draft")).toBeVisible(),await s(a.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await s(a.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
