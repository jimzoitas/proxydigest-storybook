import{j as t}from"./iframe-CZYXov9P.js";import{r as w}from"./ai-output-C3i7DIBs.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-DsNddhWg.js";import{B as b}from"./button-btviNNTv.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-CpNNzArP.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-sOkz4urX.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Bdp5_5EY.js";import"./overlay-events-hIRfM7SB.js";import"./as-child-button-C7if_8Wv.js";import"./AlertDialogTrigger-DOhfvSPZ.js";import"./DialogTrigger-DCOU-uZn.js";import"./useIsoLayoutEffect-BG3bqcnA.js";import"./useRenderElement-C88YytSA.js";import"./useOpenInteractionType-hHOo9-ZX.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BnD7fZD4.js";import"./useOnMount-BuCKk5Ka.js";import"./useAnimationFrame-DQ1Ck22J.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-BWHBA7OI.js";import"./index-qqs3jrHD.js";import"./index-B4bYgqv-.js";import"./reason-parts-_38d1tBM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DLX5dtfz.js";import"./with-selector-DdFjKt5H.js";import"./useValueAsRef-B4iSPVF9.js";import"./FloatingRootStore-ClyfcUv-.js";import"./useOpenChangeComplete-CNyXWUc9.js";import"./useTransitionStatus-RcdWyG8G.js";import"./useValueChanged-uZgjJKwk.js";import"./store-BvO1PRRU.js";import"./useButton-ZZa8EQIy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DTFqjkTF.js";import"./composite-DrRmP47D.js";import"./inertValue-Cn4z4Yit.js";import"./usePopupHandleStore-CLJk3QDz.js";import"./DialogRoot-xzdq1T35.js";import"./x-CeGkXHtd.js";import"./createLucideIcon-DaXqdCyH.js";import"./badge-BlMdKfpz.js";import"./index-B8k91cqS.js";import"./helpers-HOfEgJo2.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./useTranslation-jlF0yXPU.js";import"./accordion-BLW9yXT8.js";import"./accordion-CVGYUhNk.js";import"./slot-C7_yGlsc.js";import"./useRender-1UC7_SBj.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-BDgd8ntt.js";import"./useControlled-CRRMWmJ-.js";import"./CompositeList-C263R77s.js";import"./useCompositeListItem-Djb1g42f.js";import"./useCollapsiblePanel-CY8kbEvG.js";import"./chevron-down-nbGondK3.js";import"./skeleton-Db-XNcHA.js";import"./use-api-Buer_kCq.js";import"./store-NZR_ISHP.js";import"./index-BQtWxsvZ.js";import"./enums-7y7kPbpi.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DUEZova3.js";import"./scale-CrBmz1R_.js";import"./flask-conical-D0MgwlLM.js";import"./square-pen-WA0Zqosf.js";import"./index-eFzBnIYF.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-B972aXAv.js";import"./request-Dq6XREZ9.js";import"./trackPosthogEvent-Cqxasb4g.js";import"./package-x-BGvzfN7N.js";import"./arrow-up-right-_bfpMCFC.js";import"./chunk-WWGJGFF6-BQlaOb1C.js";import"./badge-DVjBeFnh.js";import"./cn-M6QGW1UD.js";import"./Indicator-V3Pn9Q0M.js";import"./Button-C8to5FqA.js";import"./loader-circle-CeQqr5-X.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const sr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
}`,...n.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...n.parameters?.docs?.description}}};const pr=["Playground","OpenMention","Processing","Loading","Error","Empty","NoIdentifier","Anatomy","AnatomyPreview"];export{g as Anatomy,n as AnatomyPreview,d as Empty,l as Error,c as Loading,u as NoIdentifier,p as OpenMention,s as Playground,m as Processing,pr as __namedExportsOrder,sr as default};
