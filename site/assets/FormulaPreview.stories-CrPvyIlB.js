import{j as t}from"./iframe-DqysyKgU.js";import{r as w}from"./ai-output-B_oOQagu.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-BDjTSyfp.js";import{B as b}from"./button-DGi4SVGU.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-CP_8Guzl.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-C7JS_DDG.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Dvq4D-NO.js";import"./overlay-events-tDrftSv-.js";import"./as-child-button-Dd2Lwn6L.js";import"./AlertDialogTrigger-DFgTNZPn.js";import"./DialogTrigger-CcHYP-JL.js";import"./useIsoLayoutEffect-Ctem3BXr.js";import"./useRenderElement-BwAc4f20.js";import"./useOpenInteractionType-D3PxL-SM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BCua0deO.js";import"./useOnMount-DwVLf5U5.js";import"./useAnimationFrame-Cm-t9yFf.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CC-kT2WH.js";import"./index-B_5hGyID.js";import"./index-2LTfK-9M.js";import"./reason-parts-CL3gZYqn.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CE8J6WAs.js";import"./with-selector-CnG-1beq.js";import"./useValueAsRef-_OXW-Tp4.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-B4k8gGW5.js";import"./useOpenChangeComplete-CLngVyGY.js";import"./useTransitionStatus-B-y59qjF.js";import"./useValueChanged-C79vUu3q.js";import"./store-Vi8CYh6Z.js";import"./useButton-CVLyGkpJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-B-N8Ci_0.js";import"./composite-DrRmP47D.js";import"./inertValue-Boy5lLn7.js";import"./usePopupHandleStore-BaNvO3-1.js";import"./DialogRoot-ZJ_CBeWO.js";import"./x-gFsi4VEo.js";import"./createLucideIcon-BmqEkrRq.js";import"./badge-BfCk5oy4.js";import"./index-B8k91cqS.js";import"./helpers-CSJd_h2b.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-BYiDQyBQ.js";import"./accordion-wrB5_RrG.js";import"./accordion-S0xQRnnm.js";import"./slot-CHVFU_GA.js";import"./useRender-CVeT4MAM.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-fLouA_0O.js";import"./useControlled-CA6x0lJF.js";import"./CompositeList-DUmspVn0.js";import"./useCompositeListItem-dDACiVra.js";import"./useCollapsiblePanel-CWzhUejd.js";import"./chevron-down-D7qYNtR9.js";import"./skeleton-DbJkhvdI.js";import"./use-api-M5CTGcbw.js";import"./store-CDCsEJCQ.js";import"./index-BQtWxsvZ.js";import"./enums-CdT64rzZ.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DzDUDzx3.js";import"./scale-DrbEOywZ.js";import"./flask-conical-Drt_6XOQ.js";import"./square-pen-Iu6RpZxP.js";import"./index-C5WJseRw.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-DTDVix02.js";import"./request-BDQzHrSM.js";import"./trackPosthogEvent-DAH7SqtU.js";import"./package-x-Xh5bnyGA.js";import"./arrow-up-right-CIA1zXw_.js";import"./chunk-WWGJGFF6-BFububN2.js";import"./badge-CNF7VwYb.js";import"./cn-M6QGW1UD.js";import"./Indicator-BXeDQzrH.js";import"./Button-CCcbkp62.js";import"./loader-circle-C33TzOET.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const pr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

### API and states
formulaId is a string or null; null gives details-unavailable content without a request. formulaName names the dialog and mention. Dialog children must accept the shared DialogTrigger asChild props. Ready, pending, empty and error examples use actual responses; the processing example contains a mixing step. Open recipe links to the source's existing \`/formulas/{id}\` route in a new tab. No recipe is saved or applied.

### Accessibility and host obligations
The inline button is named by the recipe, the modal is titled and scroll capped, and the shared Base UI dialog adapter owns Escape/focus return. Keep ingredients and processing details read-only. Yield/cost values are explicit finite sample responses, not client-calculated authoritative results. Keyboard and click dismissal are exercised; server calculations and browser downloading remain integration responsibilities.`}}}},s={},p={play:async({canvasElement:e})=>{const r=i(e).getByRole("button",{name:"@Oat cocoa drink"});await a(r).toHaveAttribute("data-variant","secondary"),r.focus(),await y.keyboard("{Enter}");const o=i(await i(document.body).findByRole("dialog"));await a(await o.findByText("Oat flour")).toBeVisible(),await a(await o.findByText("Mix beverage")).toBeVisible(),await y.keyboard("{Escape}"),await a(i(document.body).queryByRole("dialog")).not.toBeInTheDocument(),await a(r).toHaveFocus()}},m={args:{surface:"preview"},play:async({canvasElement:e})=>{await a(await i(e).findByText("Mix beverage")).toBeVisible()}},c={args:{surface:"preview"},parameters:{msw:{handlers:w("loading")}}},l={args:{surface:"preview"},parameters:{msw:{handlers:w("error")}},play:async({canvasElement:e})=>{await a(await i(e).findByText("Local recipe preview unavailable")).toBeVisible()}},d={args:{surface:"preview"},parameters:{msw:{handlers:w("empty")}}},u={args:{surface:"preview",formulaId:""}},g={args:{surface:"dialog"},parameters:{docs:{description:{story:"Trigger → titled modal → formula details → initial ingredients → processing steps → source-recipe link. Open the real modal to inspect its sections."}}}},n={args:{surface:"preview"}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const mention = within(canvasElement).getByRole("button", {
      name: "@Oat cocoa drink"
    });
    await expect(mention).toHaveAttribute("data-variant", "secondary");
    mention.focus();
    await userEvent.keyboard("{Enter}");
    const dialog = within(await within(document.body).findByRole("dialog"));
    await expect(await dialog.findByText("Oat flour")).toBeVisible();
    await expect(await dialog.findByText("Mix beverage")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect(within(document.body).queryByRole("dialog")).not.toBeInTheDocument();
    await expect(mention).toHaveFocus();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByText("Mix beverage")).toBeVisible();
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("loading")
    }
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("error")
    }
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByText("Local recipe preview unavailable")).toBeVisible();
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("empty")
    }
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview",
    formulaId: ""
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "dialog"
  },
  parameters: {
    docs: {
      description: {
        story: "Trigger → titled modal → formula details → initial ingredients → processing steps → source-recipe link. Open the real modal to inspect its sections."
      }
    }
  }
}`,...g.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  }
}`,...n.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...n.parameters?.docs?.description}}};const mr=["Playground","OpenMention","Processing","Loading","Error","Empty","NoIdentifier","Anatomy","AnatomyPreview"];export{g as Anatomy,n as AnatomyPreview,d as Empty,l as Error,c as Loading,u as NoIdentifier,p as OpenMention,s as Playground,m as Processing,mr as __namedExportsOrder,pr as default};
