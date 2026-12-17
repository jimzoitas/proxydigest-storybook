import{j as t}from"./iframe-C4V9yRnO.js";import{r as w}from"./ai-output-BT1TXioL.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-D3jNqZDI.js";import{B as b}from"./button-Bk7aW7NX.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-C7pQpQos.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-D-BKxJ4O.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DtBmUNIb.js";import"./overlay-events-BVxotUJd.js";import"./as-child-button-DVIT3tda.js";import"./AlertDialogTrigger-VEIO9o0d.js";import"./DialogTrigger-DzRkO7WC.js";import"./useIsoLayoutEffect-B28sS3cI.js";import"./useRenderElement-FEQBGL5D.js";import"./useOpenInteractionType-P-H-hwIo.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-2Dq8fKRL.js";import"./useOnMount-DvDvUKAs.js";import"./useAnimationFrame-o2qo8exw.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Dzi2Supb.js";import"./index-CFIP3LCa.js";import"./index-Cx6cGbhr.js";import"./reason-parts-BkO3B60O.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-52KSVElc.js";import"./with-selector-XGnYtpro.js";import"./useValueAsRef-GnOBNLFW.js";import"./FloatingRootStore-JnUW8WPs.js";import"./useOpenChangeComplete-BeQb96bu.js";import"./useTransitionStatus-DTQV8O5s.js";import"./useValueChanged-C4xodncD.js";import"./store-Dzn1r6Cz.js";import"./useButton-f5UCe-Ac.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-Dezkdn4m.js";import"./composite-DrRmP47D.js";import"./inertValue-BR4sSMBf.js";import"./usePopupHandleStore-9j5dnaMP.js";import"./DialogRoot-DQTrMuSg.js";import"./x-D5SnrpmM.js";import"./createLucideIcon-DZwQi5_d.js";import"./badge-DdSQGniu.js";import"./index-B8k91cqS.js";import"./helpers-BbQ3aMoq.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./useTranslation-hO19uZ_D.js";import"./accordion-D6DfDoRY.js";import"./accordion-hlGfpoD5.js";import"./slot-CKFn18-b.js";import"./useRender-DWUVDDdM.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-0GK2hsPK.js";import"./useControlled-DzVvfyrM.js";import"./CompositeList-BsVcxIBo.js";import"./useCompositeListItem-Cb09FeGg.js";import"./useCollapsiblePanel-CqDdPCVn.js";import"./chevron-down-DViyBw_E.js";import"./skeleton-08AxFaEK.js";import"./use-api-Db4Qq_Gq.js";import"./store-JgXLwXD3.js";import"./index-BQtWxsvZ.js";import"./enums-2pYm0Loz.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DLP2ZcrH.js";import"./scale-DH4L71ex.js";import"./flask-conical-UJSqRdnO.js";import"./square-pen-COncMcLl.js";import"./index-3k4XF0LC.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-Cg604oub.js";import"./request-0CZei7NQ.js";import"./trackPosthogEvent-BUMQpafx.js";import"./package-x-DKKwSMp9.js";import"./arrow-up-right-INbmWjW4.js";import"./chunk-WWGJGFF6-BhTX15mI.js";import"./badge-DZbLnI4K.js";import"./cn-M6QGW1UD.js";import"./Indicator-GsKEfGIn.js";import"./Button-B7PYrla4.js";import"./loader-circle-DzBu7xcs.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const sr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
