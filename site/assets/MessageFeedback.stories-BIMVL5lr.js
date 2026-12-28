import{r as v,j as r}from"./iframe-DKlsR6XM.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-BSEHTv3C.js";import{B}from"./button-C0gnDAca.js";import{W as c,u as w,a as R,z as h,A as y,B as S,C as E}from"./store-Dlmq3eYG.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-Cmre8IpE.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-EmZcbODT.js";import"./dialog-DcT6Ai9F.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CUZ7CP5i.js";import"./overlay-events-DEFZP970.js";import"./as-child-button--fCpuktF.js";import"./AlertDialogTrigger-B_IMkeic.js";import"./DialogTrigger-CLzte1zK.js";import"./useIsoLayoutEffect-BnKAN8VM.js";import"./useRenderElement-CLiMMVEF.js";import"./useOpenInteractionType-eUM3wgI6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DPjM2lmj.js";import"./useOnMount-Blrq9ERs.js";import"./useAnimationFrame-BrkQX-qO.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-kZoI-mY9.js";import"./index-GGqXh_l6.js";import"./index-348cnJUU.js";import"./reason-parts-B8-hUmJo.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-WpFMeDJC.js";import"./with-selector-ZDleHz2A.js";import"./useValueAsRef-C23J5UFp.js";import"./FloatingRootStore-9Ka4LwmZ.js";import"./useOpenChangeComplete-COoYurnW.js";import"./useTransitionStatus-Ccnanaop.js";import"./useValueChanged-DMpA857U.js";import"./store-DIkcYtr-.js";import"./useButton-BoQA8JIE.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-JUgFtSut.js";import"./composite-DrRmP47D.js";import"./inertValue-bcI31tuJ.js";import"./usePopupHandleStore-BgLJXJEX.js";import"./DialogRoot-lhLjLGVd.js";import"./x-CH3sB2za.js";import"./createLucideIcon-DBRTkUs4.js";import"./popover-BPLEzpDY.js";import"./overlay-anchored-BaE_7ylf.js";import"./numeric-defaults-Da8AK_45.js";import"./slot-Cb5GdWSl.js";import"./useRender-C5TRkSna.js";import"./TooltipProvider-BXS_d8xg.js";import"./safePolygon-5ZjfpmVA.js";import"./useFocus--EDHH3Xx.js";import"./FloatingPortalLite-CWa64otq.js";import"./usePositioner-Cqb-8d5-.js";import"./DirectionContext-DYvfZaQG.js";import"./PopoverPopup-BB9m3Fqr.js";import"./useTriggerFocusGuards-LG7Kyl9W.js";import"./useTriggerSwitchTransition-37RRZfNJ.js";import"./useAnchoredPopupScrollLock-CnQuglCw.js";import"./ToolbarRootContext-BnikWYbh.js";import"./PreviewCardPopup-CGYByxft.js";import"./use-group-length-ByiyuQWZ.js";import"./thumbs-up-7ie6DK5m.js";import"./ban-Dll98387.js";import"./index-B8k91cqS.js";import"./Indicator-D7nR2T5W.js";import"./Button-jdQXFJnG.js";import"./loader-circle-DXHvHqKA.js";import"./index-BQtWxsvZ.js";import"./helpers-vD63KkAF.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-CDygcEyl.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CynL15CL.js";import"./scale-COOb4bjj.js";import"./flask-conical-Ct8KBD9J.js";import"./square-pen-BdHv5SK5.js";import"./index-DRu0BCXw.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
