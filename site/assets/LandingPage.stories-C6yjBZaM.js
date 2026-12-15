import{L as l}from"./LandingPage-CGhXBoV2.js";import"./iframe-BIKLhLkC.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Bd2DeZmY.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Cw7VoqPV.js";import"./useRender-CWfdabCu.js";import"./useRenderElement-C1kOFS18.js";import"./Indicator-BFD5B-br.js";import"./cn-a2cGjBH1.js";import"./Button-CVhNIkcr.js";import"./useButton-DPGyGbSf.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BfyPM4y3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DBTtxO6e.js";import"./createLucideIcon-S--tn2u3.js";import"./separator-CP-2JFZY.js";import"./Separator-B2Dz0mmu.js";import"./Typography-Jvwm0lnT.js";import"./tooltip-CPaFKBJc.js";/* empty css                 */import"./overlay-anchored-D5yGCb-2.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-CY9zY-KE.js";import"./ReactStore-IUB8O15H.js";import"./index-CT5b0-Ri.js";import"./index-B8ZFGp2S.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BcPm8xmH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-B2PCJDKa.js";import"./with-selector-C0KYnM2t.js";import"./FloatingRootStore-CvIZ-gfy.js";import"./useOpenChangeComplete-BejOLEzM.js";import"./useAnimationFrame-DdPX3ZqQ.js";import"./useOnMount-BALEuz1S.js";import"./useTimeout-CHLtYGZs.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BpXTImwA.js";import"./store-DA6fZdSz.js";import"./useValueAsRef-DFXJoZxu.js";import"./useBaseUiId-Br3FVq_U.js";import"./safePolygon-BXsRffqD.js";import"./useFocus-BNBJxfkN.js";import"./usePopupHandleStore-DArjwTJP.js";import"./FloatingPortalLite-yuMvztpk.js";import"./usePositioner-BycYYJDR.js";import"./DirectionContext-CNw9OywM.js";import"./as-child-button-2G3tw0gc.js";import"./overlay-events-B2xyk0Vh.js";/* empty css                            */import"./PopoverPopup-Binv6-er.js";import"./useTriggerFocusGuards-CxYcp0La.js";import"./useOpenInteractionType-BEm4ez0M.js";import"./useValueChanged-BQy7zv2O.js";import"./inertValue-ByrvH5NY.js";import"./useTriggerSwitchTransition-Bou4P0lq.js";import"./useAnchoredPopupScrollLock-CamAq709.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BLtykEl2.js";import"./PreviewCardPopup-CYTdwqBE.js";import"./use-group-length-BC2xXIqb.js";import"./useTranslation-DBwEYLZU.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
