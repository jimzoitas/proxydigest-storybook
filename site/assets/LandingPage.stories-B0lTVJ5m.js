import{L as l}from"./LandingPage-D2IKWCCa.js";import"./iframe-BljgErXe.js";import"./preload-helper-PPVm8Dsz.js";import"./button-C2tMgAYx.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-m8fhusil.js";import"./useRender-Bo6MnhBr.js";import"./useRenderElement-Dn5xL1n0.js";import"./Indicator-CiCiHonC.js";import"./cn-a2cGjBH1.js";import"./Button-B3TKnsrV.js";import"./useButton-cA-lhAxu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-SDfA5RFh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DsTbQeFv.js";import"./createLucideIcon-_Y3dXDYw.js";import"./separator-C_ksjbQe.js";import"./Separator-B5ZKd6as.js";import"./Typography-DOGDBvrC.js";import"./tooltip-DCmr5gLo.js";/* empty css                 */import"./overlay-anchored-BmuJBY3a.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-ChHIYx_k.js";import"./ReactStore-CjnB_4Kj.js";import"./index-B__5Tu47.js";import"./index-DY_SXQ3i.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dh5QZP53.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CzL6mb_P.js";import"./with-selector-CAEKayiU.js";import"./FloatingRootStore-id1jxdQa.js";import"./useOpenChangeComplete-Colmwv6X.js";import"./useAnimationFrame-CfElf1XU.js";import"./useOnMount-MLAoHHzd.js";import"./useTimeout-cNe1pqXy.js";import"./useTransitionStatus-cf5iI7CY.js";import"./store-7SyPH1je.js";import"./useValueAsRef-CsMSaZDi.js";import"./useBaseUiId-oDVhQ6R-.js";import"./safePolygon-BnzZEm0S.js";import"./useFocus-D-b6YweI.js";import"./usePopupHandleStore-nufftRks.js";import"./FloatingPortalLite-CGdpBU5y.js";import"./usePositioner-Cjqalc8X.js";import"./DirectionContext-CN6Vp0XL.js";import"./as-child-button-BkZP1O3P.js";import"./overlay-events-Dy8mSE4v.js";/* empty css                            */import"./PopoverPopup-BAVXDrTh.js";import"./useTriggerFocusGuards-C4IhRiFS.js";import"./useOpenInteractionType-ZBA3rOVr.js";import"./useValueChanged-CiGSsfEr.js";import"./inertValue-Do5_Jgz2.js";import"./useTriggerSwitchTransition-BlJPVkUv.js";import"./useAnchoredPopupScrollLock-Cx9_Szh3.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dk-kOt5D.js";import"./PreviewCardPopup-szYxXT8K.js";import"./use-group-length-DieNwlPN.js";import"./useTranslation-DOlUuXHz.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", {
      name: "Open local example"
    }));
    await expect(args.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1);
    await expect(c.getByRole("button", {
      name: "Unavailable example"
    })).toBeDisabled();
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    actionButtons: undefined
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Develop and compare a complete collection of product concepts",
    description: "This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."
      }
    }
  }
}`,...a.parameters?.docs?.source}}};const kt=["Playground","ExplicitActions","EarlyAccessPlaceholder","LongCopy","Anatomy"];export{a as Anatomy,o as EarlyAccessPlaceholder,e as ExplicitActions,r as LongCopy,t as Playground,kt as __namedExportsOrder,Ct as default};
