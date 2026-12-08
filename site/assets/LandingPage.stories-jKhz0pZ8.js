import{L as l}from"./LandingPage-Mu9IpAAf.js";import"./iframe-DLNFL_o8.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Bk-Jk3T9.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-0I2QiHkm.js";import"./useRender-ClNN4CTJ.js";import"./useRenderElement-DQHwk9OL.js";import"./Indicator-5JH709Kl.js";import"./cn-a2cGjBH1.js";import"./Button-Zfity1S6.js";import"./useButton-pbsDKlJO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DylZTG0L.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Be7EBphC.js";import"./createLucideIcon-Hj_18kPi.js";import"./separator-Btd4mvCl.js";import"./Separator-D2N61iln.js";import"./Typography-DUzobYNs.js";import"./tooltip-DRGycZHM.js";/* empty css                 */import"./overlay-anchored-CujBXqY3.js";import"./numeric-defaults-BpAJhb5R.js";import"./TooltipProvider-BrxajKYE.js";import"./ReactStore-BaGh-yO_.js";import"./index-D2Kc0C8N.js";import"./index-DP-Dpp26.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dy-t-7AA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DIYuifnq.js";import"./with-selector-ChBtnuEC.js";import"./FloatingRootStore-BcdvgP0Z.js";import"./useOpenChangeComplete-DqlFH3FD.js";import"./useAnimationFrame-CYZe-dlQ.js";import"./useOnMount-CXxKKdZd.js";import"./useTimeout-ClTxbQpQ.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BV5IGC-x.js";import"./store-h6NNQ3sq.js";import"./useValueAsRef-Xl_eab5f.js";import"./useBaseUiId-Cseqhopy.js";import"./safePolygon-CeF4sa6r.js";import"./useFocus-BfGVM356.js";import"./usePopupHandleStore-BbQPrRJZ.js";import"./FloatingPortalLite-DPdffMOn.js";import"./usePositioner-e29y-Bip.js";import"./DirectionContext-CEWxU5kL.js";import"./as-child-button-DtCAb3dR.js";import"./overlay-events-CwZ6Erku.js";/* empty css                            */import"./PopoverPopup-C1wcPOks.js";import"./useTriggerFocusGuards-KXJ3HGzp.js";import"./useOpenInteractionType-CDnm5vUD.js";import"./useValueChanged-B-DKwdKg.js";import"./inertValue-DTwiBmmM.js";import"./useTriggerSwitchTransition-CEMvBmq0.js";import"./useAnchoredPopupScrollLock-C9MJ0N2c.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C6J0ilC1.js";import"./PreviewCardPopup-nsHqBFi5.js";import"./use-group-length-Ca0Rsj9E.js";import"./useTranslation-ks8a9mu8.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
