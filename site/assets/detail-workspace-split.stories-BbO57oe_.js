import{j as i}from"./iframe-BjvWPnyK.js";import{D as n}from"./detail-workspace-split-Dax0EH7T.js";import{T as p}from"./text-DOAx6LA4.js";import{I as m}from"./input-Eo9XdolJ.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-Cz2YKntP.js";import"./react-resizable-panels.browser-DGt9112L.js";import"./use-mobile-viewport-CZhsWX7S.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-DRCcuvKr.js";import"./createLucideIcon-Cst-62XH.js";import"./tooltip-DqgxgOiY.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DXJle5Rn.js";import"./ReactStore-CXZSuGts.js";import"./index-BR426Zdn.js";import"./index-BNIh_lgU.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DmR8x-tc.js";import"./useIsoLayoutEffect-Jypue9m7.js";import"./useRenderElement-CUxYBNVD.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Csep_xQR.js";import"./with-selector-BfxszuUV.js";import"./FloatingRootStore-BJ3RDSmT.js";import"./useOpenChangeComplete-B0mV3NUQ.js";import"./useAnimationFrame-KE0rP50r.js";import"./useOnMount-QWsl7amc.js";import"./useTimeout-CG8Utu8N.js";import"./useTransitionStatus-C9Ma2ERp.js";import"./store-BYvbM3Jq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Bpk55vz3.js";import"./useBaseUiId-BxgKKo5T.js";import"./safePolygon-CGDnFCJy.js";import"./useFocus-DeqVpcQJ.js";import"./usePopupHandleStore-D2Mi7w5A.js";import"./FloatingPortalLite-B5nuJI0h.js";import"./usePositioner-DZCb8KGW.js";import"./DirectionContext-CiXpF0HC.js";import"./useRender-5hwJWj-m.js";/* empty css                    */import"./Input-D6SOjwpW.js";import"./useSetFieldFocused-CHdleSgQ.js";import"./useValueChanged-CCLhPkH7.js";const{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,pe={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:n,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:i.jsx(m,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:i.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},o={args:{density:"dense"},decorators:[e=>i.jsx("div",{className:"pf-detail-split-story-narrow",children:i.jsx(e,{})})],play:async({canvasElement:e})=>{const a=c(e);await s(a.getByLabelText("Recipe draft")).toBeVisible(),await s(a.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await s(a.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
