import{L as l}from"./LandingPage-Bmp7t0Kk.js";import"./iframe-Tsz3BOw7.js";import"./preload-helper-PPVm8Dsz.js";import"./button-W5PMfcTO.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-obfhoaMW.js";import"./useRender-C8TUQO-L.js";import"./useRenderElement-BbCd1vm-.js";import"./Indicator-DXP-IBv7.js";import"./cn-a2cGjBH1.js";import"./Button-B3M1EVkx.js";import"./useButton-8UQxj3_f.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-B_YpnRto.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CjlqrQPg.js";import"./createLucideIcon-BvhwlY7g.js";import"./separator-DKrPFd_u.js";import"./Separator-CLRPla5f.js";import"./Typography-MAlpaoad.js";import"./tooltip-Di0DLECR.js";/* empty css                 */import"./overlay-anchored-Dos-xnAC.js";import"./numeric-defaults-C4vUe1JI.js";import"./TooltipProvider-CzF3iW_r.js";import"./ReactStore-BOty-snv.js";import"./index-C0CxQZbJ.js";import"./index-pHsHdOw1.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BfeavavP.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DgWQ7rGG.js";import"./with-selector-BFo4V6xr.js";import"./FloatingRootStore-6nKvB2g1.js";import"./useOpenChangeComplete-DOdduOGy.js";import"./useAnimationFrame-DOdk_pzn.js";import"./useOnMount-CIIQdyk_.js";import"./useTimeout-_J6mcVv4.js";import"./useTransitionStatus-GdEYdZ1o.js";import"./store-sIn0nS2x.js";import"./useValueAsRef-CndMdOGW.js";import"./useBaseUiId-Cxw_7qiq.js";import"./safePolygon-DOjp4XDK.js";import"./useFocus-BtdqCX_g.js";import"./usePopupHandleStore-D13P7YC6.js";import"./FloatingPortalLite-CUFxe9Az.js";import"./usePositioner-Dv2uR0fQ.js";import"./DirectionContext-BwTMCTbf.js";import"./as-child-button-BK2LPT2l.js";import"./overlay-events-CA2dHOm2.js";/* empty css                            */import"./PopoverPopup-KOyz3g7s.js";import"./useTriggerFocusGuards-DbfiiCP0.js";import"./useOpenInteractionType-DyEBLcCA.js";import"./useValueChanged-GyeQSsL6.js";import"./inertValue-C89UoxsQ.js";import"./useTriggerSwitchTransition-Cqvt8jnD.js";import"./useAnchoredPopupScrollLock-BGZD9jKT.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DwY2E2pg.js";import"./PreviewCardPopup-WcCf8ryk.js";import"./use-group-length-BWHmMVte.js";import"./useTranslation-Ctc1-IGg.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
