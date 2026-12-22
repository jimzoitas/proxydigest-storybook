import{r as v,j as r}from"./iframe-immX5XYj.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-BSnZSPhL.js";import{B}from"./button-BmgAJLvT.js";import{W as c,u as w,a as R,z as h,A as y,B as S,C as E}from"./store-sQfEpLGK.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-q4WhddvH.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-Ce1o8mLB.js";import"./dialog-CyZUZ_m-.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BhoOJufz.js";import"./overlay-events-DW1lbiIB.js";import"./as-child-button-BjnUXqrc.js";import"./AlertDialogTrigger-CCv2CRtG.js";import"./DialogTrigger-CjEKgtZg.js";import"./useIsoLayoutEffect-4fEr3e79.js";import"./useRenderElement-BafIqLDt.js";import"./useOpenInteractionType-DZ2-pLfx.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-B5GtIAOU.js";import"./useOnMount-YfYh1iFm.js";import"./useAnimationFrame-DgRoMwr8.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-C1XmELXZ.js";import"./index-DBpJbEB6.js";import"./index-uJUyyLxt.js";import"./reason-parts-CN0CS1f1.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BKr-hdue.js";import"./with-selector-Bx7zGFyi.js";import"./useValueAsRef-jzFnt_3N.js";import"./FloatingRootStore-D6x1x6sP.js";import"./useOpenChangeComplete-C6_S2Bjh.js";import"./useTransitionStatus-CEaqHwq2.js";import"./useValueChanged-CetZh08j.js";import"./store-CZ0FXbv3.js";import"./useButton-DDSMiFMt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BoyN5mhH.js";import"./composite-DrRmP47D.js";import"./inertValue-BNywhKE7.js";import"./usePopupHandleStore-B9ImbIMc.js";import"./DialogRoot-911142OJ.js";import"./x-BSO6ZXhI.js";import"./createLucideIcon-5PtV2NKY.js";import"./popover-DdM2c_qY.js";import"./overlay-anchored-C4vYsdK5.js";import"./numeric-defaults-sbxQajHi.js";import"./slot-CsERhBl3.js";import"./useRender-Dbr74T2c.js";import"./TooltipProvider-D8eZDz7k.js";import"./safePolygon-x0BLhn--.js";import"./useFocus-CBOBflQQ.js";import"./FloatingPortalLite-CLHKJptn.js";import"./usePositioner-Cegw36ch.js";import"./DirectionContext-BpDjMbUI.js";import"./PopoverPopup-Bkeg1WbA.js";import"./useTriggerFocusGuards-gfPoOmpB.js";import"./useTriggerSwitchTransition-BKdJQvaL.js";import"./useAnchoredPopupScrollLock-BDJEmZd7.js";import"./ToolbarRootContext-CzG6owFX.js";import"./PreviewCardPopup-_GimyV1K.js";import"./use-group-length-DBASL5Y8.js";import"./thumbs-up-DW3AJFnV.js";import"./ban-DC7EXUxg.js";import"./index-B8k91cqS.js";import"./Indicator-MjvcDkbZ.js";import"./Button-i7VfapRq.js";import"./loader-circle-BTdcChIM.js";import"./index-BQtWxsvZ.js";import"./helpers-CeFnJve6.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-e5A15h_9.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BrJs8tQE.js";import"./scale-BFx5NRUj.js";import"./flask-conical-0yQYRCgV.js";import"./square-pen-CFDsQLy_.js";import"./index-rlV_GwOF.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", {
      name: "Positive feedback"
    }));
    await userEvent.click(within(document.body).getByRole("button", {
      name: getFeedbackOptions(args.scope, "positive")[0].label
    }));
    await expect(c.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending");
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeDisabled();
    await userEvent.click(c.getByRole("button", {
      name: "Clear local feedback"
    }));
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeEnabled();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "positive"
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const button = c.getByRole("button", {
      name: "Positive feedback"
    });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(c.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending");
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "negative"
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    pending: true
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeDisabled();
    await expect(c.getByRole("button", {
      name: "Negative feedback"
    })).toBeDisabled();
  }
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    scope: WebSocketScopeSchema.enum.regulatory_agent
  }
}`,...u.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "positive"
  }
}`,...s.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...s.parameters?.docs?.description}}};const mt=["Playground","PositiveSelection","NegativeSelection","Pending","RegulatoryReasons","AnatomySelected"];export{s as AnatomySelected,d as NegativeSelection,l as Pending,p as Playground,m as PositiveSelection,u as RegulatoryReasons,mt as __namedExportsOrder,pt as default};
