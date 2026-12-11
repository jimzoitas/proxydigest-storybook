import{L as l}from"./LandingPage-DDJWUvSR.js";import"./iframe-Bh2O1w89.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CT1qPFRp.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-lwedfUwP.js";import"./useRender-fg4K0sho.js";import"./useRenderElement-Dnvfbt_9.js";import"./Indicator-C5Gu7pK6.js";import"./cn-a2cGjBH1.js";import"./Button-Dhdi1ZYP.js";import"./useButton-BuKQ89sR.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Dnb_L8lt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Qoqb8Kgv.js";import"./createLucideIcon-CgQKyCtd.js";import"./separator-xKsku7RL.js";import"./Separator-DgEyH5i4.js";import"./Typography-CDmi1Yp3.js";import"./tooltip-CcvIy1f5.js";/* empty css                 */import"./overlay-anchored-BMxeJpom.js";import"./numeric-defaults-RYMSUR0g.js";import"./TooltipProvider-CBcjD21v.js";import"./ReactStore-BHlkIcrZ.js";import"./index-CFZp5eYp.js";import"./index-CsIYo0l3.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BD20FX2d.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DoDanc9w.js";import"./with-selector-CuPaWs_x.js";import"./FloatingRootStore-KU3ADvst.js";import"./useOpenChangeComplete-B4XpsXg-.js";import"./useAnimationFrame-DYP9xRPL.js";import"./useOnMount-1PPtN531.js";import"./useTimeout-CH00F4E0.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DFxLnNGS.js";import"./store-E_z9qDna.js";import"./useValueAsRef-DFM8tvXY.js";import"./useBaseUiId-CWj62lck.js";import"./safePolygon-CSz-cwv5.js";import"./useFocus-B2BP7gzM.js";import"./usePopupHandleStore-OYLz2fFO.js";import"./FloatingPortalLite-CGRxBFFi.js";import"./usePositioner-BmAn400p.js";import"./DirectionContext-DT8lMqOG.js";import"./as-child-button-BjZwN2IX.js";import"./overlay-events-BSP1W_aF.js";/* empty css                            */import"./PopoverPopup-C7Mv18dB.js";import"./useTriggerFocusGuards-D6ByPzX4.js";import"./useOpenInteractionType-BHOq0OFA.js";import"./useValueChanged-BjnZnRMI.js";import"./inertValue-BPBOGTVX.js";import"./useTriggerSwitchTransition-D2AK9JLr.js";import"./useAnchoredPopupScrollLock-6HAlMoWJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-n0oyml1Y.js";import"./PreviewCardPopup-DMUcufyu.js";import"./use-group-length-CLKPkR6c.js";import"./useTranslation-C5-Mih3P.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
