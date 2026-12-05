import{L as l}from"./LandingPage-CfiF5TdT.js";import"./iframe-5YWdLWvk.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Bd613Hhh.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-D7kdkUbH.js";import"./useRender-B-ACZuby.js";import"./useRenderElement-CiA_NMPE.js";import"./Indicator-qLoPk8C2.js";import"./cn-a2cGjBH1.js";import"./Button-DMG0EvNH.js";import"./useButton-aVub1lOt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-MWtCHQ5H.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BZ6ZsERN.js";import"./createLucideIcon-B7TwRUtu.js";import"./separator-Dv_qQHQv.js";import"./Separator-HXPwCxq3.js";import"./Typography-BUnByE2N.js";import"./tooltip-DjA2mvRV.js";/* empty css                 */import"./overlay-anchored-CqKG44XK.js";import"./numeric-defaults-DiayYBSE.js";import"./TooltipProvider-DhdpxrLr.js";import"./ReactStore-CurJ96xD.js";import"./index-BJ1JhSrz.js";import"./index-DfiLokdj.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C9Am5qbz.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-C6HdrS4y.js";import"./with-selector-Dc_kpz3_.js";import"./FloatingRootStore-B4JPezn7.js";import"./useOpenChangeComplete-BrcJMexk.js";import"./useAnimationFrame-CeSuFspF.js";import"./useOnMount-CcTcuB5v.js";import"./useTimeout-BMY9E_Wp.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-p3pVRnCO.js";import"./store-DxgiQMY4.js";import"./useValueAsRef-DEuQJRMF.js";import"./useBaseUiId-B34QWywP.js";import"./safePolygon-Bt-e90Qw.js";import"./useFocus-DmScLt1J.js";import"./usePopupHandleStore-DzNQsjJy.js";import"./FloatingPortalLite-CeEFf_LM.js";import"./usePositioner-8ctg2bNJ.js";import"./DirectionContext-CgDI_GKV.js";import"./as-child-button-D4GwoNgL.js";import"./overlay-events-DVrKvywc.js";/* empty css                            */import"./PopoverPopup-Cg2pjb19.js";import"./useTriggerFocusGuards-i2LipV-q.js";import"./useOpenInteractionType-IXUfJ5Qs.js";import"./useValueChanged-BiOPoPUW.js";import"./inertValue-CIZECjDm.js";import"./useTriggerSwitchTransition-y5nxORA9.js";import"./useAnchoredPopupScrollLock-Bq8DE9z7.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BW3w_SqO.js";import"./PreviewCardPopup-DVrJV-V6.js";import"./use-group-length-DZkNx704.js";import"./useTranslation-DR4W0xqz.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}};const Ot=["Playground","ExplicitActions","EarlyAccessPlaceholder","LongCopy","Anatomy"];export{a as Anatomy,o as EarlyAccessPlaceholder,e as ExplicitActions,r as LongCopy,t as Playground,Ot as __namedExportsOrder,kt as default};
