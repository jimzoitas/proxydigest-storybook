import{L as l}from"./LandingPage-Mu18E2M0.js";import"./iframe-CtVhrnIN.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CU296WPO.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-tDk6F_YG.js";import"./useRender-gLB9qb_-.js";import"./useRenderElement-BBZ9Lunu.js";import"./Indicator-jEV_cMJQ.js";import"./cn-a2cGjBH1.js";import"./Button-i2YxXeEM.js";import"./useButton-DiCPZDVi.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D8cr1aQ2.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BC566kFP.js";import"./createLucideIcon-OugvbQ-O.js";import"./separator-CKuGH9ea.js";import"./Separator-DMIxm0MX.js";import"./Typography-B61InuCO.js";import"./tooltip-N6CjIjlp.js";/* empty css                 */import"./overlay-anchored-4BzYePiG.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-DOPizatg.js";import"./ReactStore-B-aI_uyE.js";import"./index-Cmhd5Xag.js";import"./index-o7_IAX6Q.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C5psDnsI.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CGEKviYi.js";import"./with-selector-BKohxYAz.js";import"./FloatingRootStore-AmuHUxfh.js";import"./useOpenChangeComplete-Db8kdGlr.js";import"./useAnimationFrame-k466lnBk.js";import"./useOnMount-CmXzTlEt.js";import"./useTimeout-CU55axPK.js";import"./useTransitionStatus-DxYXsUJs.js";import"./store-B67G2muQ.js";import"./useValueAsRef-thjN-Jbx.js";import"./useBaseUiId-z7Hp2rrY.js";import"./safePolygon-CobPFG8n.js";import"./useFocus-DPkPeS4g.js";import"./usePopupHandleStore-BhAdkpOb.js";import"./FloatingPortalLite-CQy3PSfY.js";import"./usePositioner-DIrOMIhL.js";import"./DirectionContext-MxIGTBuT.js";import"./as-child-button-DEXAmNOa.js";import"./overlay-events-BZ4Q6j5F.js";/* empty css                            */import"./PopoverPopup-BIfksmch.js";import"./useTriggerFocusGuards-M95xaIbY.js";import"./useOpenInteractionType-CZFZ2rRw.js";import"./useValueChanged-QuN8NWf3.js";import"./inertValue-DEgGZzNL.js";import"./useTriggerSwitchTransition-B9jnAv0G.js";import"./useAnchoredPopupScrollLock-B6UFgePt.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-792nmmtK.js";import"./PreviewCardPopup-D2VT8rqi.js";import"./use-group-length-DbIepXSh.js";import"./useTranslation-BZFoiew8.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
