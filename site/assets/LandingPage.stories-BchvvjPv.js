import{L as l}from"./LandingPage-BF--i3mU.js";import"./iframe-CdpVN9wH.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DOB2hlTW.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BR2Y4127.js";import"./useRender-D9vzExTY.js";import"./useRenderElement-DBh3SJYf.js";import"./Indicator-CpHSJyVh.js";import"./cn-a2cGjBH1.js";import"./Button-BQz2HcXR.js";import"./useButton-Z0J-omoZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BtsMIpbh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CDW2E3ma.js";import"./createLucideIcon-Bx4kiNr9.js";import"./separator-DJ1Q8rMa.js";import"./Separator-DzZhVNid.js";import"./Typography-cE8A4gBk.js";import"./tooltip-DfIGnCyU.js";/* empty css                 */import"./overlay-anchored-rfsaiIe4.js";import"./numeric-defaults-CEb0hA8-.js";import"./TooltipProvider-CPnZ5CCh.js";import"./ReactStore-CQ2Sutuq.js";import"./index-JkNnwkWU.js";import"./index-xvxIdIPZ.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DttQ9hEZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-uOuTYgPb.js";import"./with-selector-pwXqxR0h.js";import"./FloatingRootStore-Bu9MN2yG.js";import"./useOpenChangeComplete-Dte5zK-w.js";import"./useAnimationFrame-B1dn9ajy.js";import"./useOnMount-wFzcsaiJ.js";import"./useTimeout-C1EDdKq2.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DHSE8NxT.js";import"./store-Cr95grbr.js";import"./useValueAsRef-BSIW5xxb.js";import"./useBaseUiId-C5fFcxg3.js";import"./safePolygon-DWwbCXne.js";import"./useFocus-NaxlxxIK.js";import"./usePopupHandleStore-DYxiH2o4.js";import"./FloatingPortalLite-LNUAdHXG.js";import"./usePositioner-w21v98PR.js";import"./DirectionContext-HpO7snNv.js";import"./as-child-button-wm3voJ7D.js";import"./overlay-events-Ku8BozZk.js";/* empty css                            */import"./PopoverPopup-CgrF81to.js";import"./useTriggerFocusGuards-BNuFX2M0.js";import"./useOpenInteractionType-DUm0Ygqz.js";import"./useValueChanged-Cz6Ylfos.js";import"./inertValue-DnvTc3gj.js";import"./useTriggerSwitchTransition-D_ljWNSg.js";import"./useAnchoredPopupScrollLock-OzKVSOcJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-kEBoZwxY.js";import"./PreviewCardPopup-Drj3UAmw.js";import"./use-group-length-RyObVpr4.js";import"./useTranslation-DcHzkT0v.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
