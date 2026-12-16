import{j as i}from"./iframe-CePv-lBW.js";import{D as n}from"./detail-workspace-split-DD4Q6Bkc.js";import{T as p}from"./text-CTOA1-7S.js";import{I as m}from"./input-MHea74j_.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-DD-ezs7G.js";import"./react-resizable-panels.browser-cGelHTW2.js";import"./use-mobile-viewport-CHhs8LUr.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-6MBRDsyY.js";import"./createLucideIcon-DiXqwjyw.js";import"./tooltip-BcKrDLnG.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BeFLOjhj.js";import"./ReactStore-_IAzJR7R.js";import"./index-CRbCcA_c.js";import"./index-Cek0URo6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bw5MM_FC.js";import"./useIsoLayoutEffect-CUC3MhZW.js";import"./useRenderElement-CMBnKgDV.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Do5DmRqN.js";import"./with-selector-DLFMtdh2.js";import"./FloatingRootStore-BWfvgMIL.js";import"./useOpenChangeComplete-DXzu0P9L.js";import"./useAnimationFrame-CN-Wwo8Y.js";import"./useOnMount-CWOdLxsK.js";import"./useTimeout-DPofB2XJ.js";import"./useTransitionStatus-4LO6T39z.js";import"./store-Bp7sAq7b.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-MDqLawUC.js";import"./useBaseUiId-CADWuBAL.js";import"./safePolygon-BJMij-EF.js";import"./useFocus-BP7niCQN.js";import"./usePopupHandleStore-XoHhHvAM.js";import"./FloatingPortalLite-BIF49pNo.js";import"./usePositioner-BLHsC2T-.js";import"./DirectionContext-iQf1EVj6.js";import"./useRender-iarS9i92.js";/* empty css                    */import"./Input-BGmfcndh.js";import"./useSetFieldFocused-BzEkQ8LV.js";import"./useValueChanged-H0fOaYiV.js";const{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,pe={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:n,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:i.jsx(m,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:i.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},o={args:{density:"dense"},decorators:[e=>i.jsx("div",{className:"pf-detail-split-story-narrow",children:i.jsx(e,{})})],play:async({canvasElement:e})=>{const a=c(e);await s(a.getByLabelText("Recipe draft")).toBeVisible(),await s(a.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await s(a.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
