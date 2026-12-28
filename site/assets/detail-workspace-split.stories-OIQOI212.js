import{j as i}from"./iframe-BUjDPVnK.js";import{D as n}from"./detail-workspace-split-D_5rNIE1.js";import{T as p}from"./text-D8P0kip3.js";import{I as m}from"./input-DrBF-wMd.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-BZUQ0hSx.js";import"./react-resizable-panels.browser-DsvqXMTJ.js";import"./use-mobile-viewport-BKImn9_9.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-BdbGHr0Y.js";import"./createLucideIcon-rKKatfk3.js";import"./tooltip-qLwMXagb.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-C5eAhcoS.js";import"./ReactStore-Do30a4Gy.js";import"./index-CBr4ytjA.js";import"./index-Dc6qZ_wj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-YkHRL53g.js";import"./useIsoLayoutEffect-DkcCDjby.js";import"./useRenderElement-BB_tIBlD.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DM0QuNKW.js";import"./with-selector-Buwrg5K6.js";import"./FloatingRootStore-DZcnCl8-.js";import"./useOpenChangeComplete-D1Jtw7Xz.js";import"./useAnimationFrame-DiudNHzI.js";import"./useOnMount-BbywSjt7.js";import"./useTimeout-BKyPMRSh.js";import"./useTransitionStatus-CoTFTGoj.js";import"./store-BHFolFGe.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DRMg7m6a.js";import"./useBaseUiId-Bq6FeMr2.js";import"./safePolygon-DexWUnN8.js";import"./useFocus-DVzhC-26.js";import"./usePopupHandleStore-RfhXtxBW.js";import"./FloatingPortalLite-AxHvSPi9.js";import"./usePositioner-DlhPI6rv.js";import"./DirectionContext-D1GEGLmD.js";import"./useRender-CWNTzKgy.js";/* empty css                    */import"./Input-CxAK-8k1.js";import"./useSetFieldFocused-CwO9jAP6.js";import"./useValueChanged-BT8uE3ku.js";const{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,pe={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:n,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:i.jsx(m,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:i.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},o={args:{density:"dense"},decorators:[e=>i.jsx("div",{className:"pf-detail-split-story-narrow",children:i.jsx(e,{})})],play:async({canvasElement:e})=>{const a=c(e);await s(a.getByLabelText("Recipe draft")).toBeVisible(),await s(a.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await s(a.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
