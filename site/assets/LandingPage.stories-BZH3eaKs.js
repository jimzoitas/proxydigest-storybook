import{L as l}from"./LandingPage-B-jX2zgG.js";import"./iframe-immX5XYj.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BmgAJLvT.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CsERhBl3.js";import"./useRender-Dbr74T2c.js";import"./useRenderElement-BafIqLDt.js";import"./Indicator-MjvcDkbZ.js";import"./cn-a2cGjBH1.js";import"./Button-i7VfapRq.js";import"./useButton-DDSMiFMt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-4fEr3e79.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BTdcChIM.js";import"./createLucideIcon-5PtV2NKY.js";import"./separator-BIEL_6Dq.js";import"./Separator-DOMacyOB.js";import"./Typography-DNvgxj_Y.js";import"./tooltip-Bj99w5eU.js";/* empty css                 */import"./overlay-anchored-C4vYsdK5.js";import"./numeric-defaults-sbxQajHi.js";import"./TooltipProvider-D8eZDz7k.js";import"./ReactStore-C1XmELXZ.js";import"./index-DBpJbEB6.js";import"./index-uJUyyLxt.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CN0CS1f1.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BKr-hdue.js";import"./with-selector-Bx7zGFyi.js";import"./FloatingRootStore-D6x1x6sP.js";import"./useOpenChangeComplete-C6_S2Bjh.js";import"./useAnimationFrame-DgRoMwr8.js";import"./useOnMount-YfYh1iFm.js";import"./useTimeout-B5GtIAOU.js";import"./useTransitionStatus-CEaqHwq2.js";import"./store-CZ0FXbv3.js";import"./useValueAsRef-jzFnt_3N.js";import"./useBaseUiId-BoyN5mhH.js";import"./safePolygon-x0BLhn--.js";import"./useFocus-CBOBflQQ.js";import"./usePopupHandleStore-B9ImbIMc.js";import"./FloatingPortalLite-CLHKJptn.js";import"./usePositioner-Cegw36ch.js";import"./DirectionContext-BpDjMbUI.js";import"./as-child-button-BjnUXqrc.js";import"./overlay-events-DW1lbiIB.js";/* empty css                            */import"./PopoverPopup-Bkeg1WbA.js";import"./useTriggerFocusGuards-gfPoOmpB.js";import"./useOpenInteractionType-DZ2-pLfx.js";import"./useValueChanged-CetZh08j.js";import"./inertValue-BNywhKE7.js";import"./useTriggerSwitchTransition-BKdJQvaL.js";import"./useAnchoredPopupScrollLock-BDJEmZd7.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CzG6owFX.js";import"./PreviewCardPopup-_GimyV1K.js";import"./use-group-length-DBASL5Y8.js";import"./useTranslation-Db1hi92L.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
