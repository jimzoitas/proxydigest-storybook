import{L as l}from"./LandingPage-CRCHDYRw.js";import"./iframe--tQF9L0Q.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DsyJzKuW.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DmU2S21H.js";import"./useRender-D4ymGN2Y.js";import"./useRenderElement-DoyzuBCm.js";import"./Indicator-DjJsjI_H.js";import"./cn-a2cGjBH1.js";import"./Button-DaUgu42T.js";import"./useButton-CfoydsCM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CECrRE43.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CAsEVwO2.js";import"./createLucideIcon-uVY4LbOK.js";import"./separator-El2mj8tb.js";import"./Separator-CQuGBokC.js";import"./Typography-bStY9ZgJ.js";import"./tooltip-Cm1yyG1t.js";/* empty css                 */import"./overlay-anchored-CAgGehdj.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-CaKY2so7.js";import"./ReactStore-DTLGyVN7.js";import"./index-DtGGPHrH.js";import"./index-DJPCl39Z.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-WXlEnI3Y.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BabQ5pPe.js";import"./with-selector-D8DC32LS.js";import"./FloatingRootStore-B7dpRLTW.js";import"./useOpenChangeComplete-DdfLAuKw.js";import"./useAnimationFrame-DUdnO0Ie.js";import"./useOnMount-cEvhoCqE.js";import"./useTimeout-BVc6vdA_.js";import"./useTransitionStatus-B48Rk3-o.js";import"./store-D2E6d0Z0.js";import"./useValueAsRef-BtZ-J0NF.js";import"./useBaseUiId-k_fz_SQe.js";import"./safePolygon-BEMCFqYs.js";import"./useFocus-8NhVPH34.js";import"./usePopupHandleStore-CPkV9M5j.js";import"./FloatingPortalLite-N2EMdS9x.js";import"./usePositioner-CBe7j8oy.js";import"./DirectionContext-xm8TjQ1k.js";import"./as-child-button-BRIK1qJO.js";import"./overlay-events-M_UiAYJI.js";/* empty css                            */import"./PopoverPopup-sTdw_RLl.js";import"./useTriggerFocusGuards-C2OuZgtC.js";import"./useOpenInteractionType-SNoeGs7C.js";import"./useValueChanged-DeYQTMtY.js";import"./inertValue-B2aEd7f7.js";import"./useTriggerSwitchTransition-DM_zOmpz.js";import"./useAnchoredPopupScrollLock-Bjpp85eN.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BuAIxtHf.js";import"./PreviewCardPopup-C0PjLTXM.js";import"./use-group-length-BRptrIju.js";import"./useTranslation-R5E1Yrpi.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
