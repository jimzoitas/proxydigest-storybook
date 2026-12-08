import{j as a}from"./iframe-DLNFL_o8.js";import{r as g}from"./ai-output-C6gzlvds.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-CUvR3Q5e.js";import{B as b}from"./button-Bk-Jk3T9.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-0Ndk5tuF.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-BLvturVT.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Dn1BWtKZ.js";import"./overlay-events-CwZ6Erku.js";import"./as-child-button-DtCAb3dR.js";import"./AlertDialogTrigger-C7Ns4q4z.js";import"./DialogTrigger-CWIZ8OZR.js";import"./useIsoLayoutEffect-DylZTG0L.js";import"./useRenderElement-DQHwk9OL.js";import"./useOpenInteractionType-CDnm5vUD.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-ClTxbQpQ.js";import"./useOnMount-CXxKKdZd.js";import"./useAnimationFrame-CYZe-dlQ.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BaGh-yO_.js";import"./index-D2Kc0C8N.js";import"./index-DP-Dpp26.js";import"./reason-parts-Dy-t-7AA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DIYuifnq.js";import"./with-selector-ChBtnuEC.js";import"./useValueAsRef-Xl_eab5f.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BcdvgP0Z.js";import"./useOpenChangeComplete-DqlFH3FD.js";import"./useTransitionStatus-BV5IGC-x.js";import"./useValueChanged-B-DKwdKg.js";import"./store-h6NNQ3sq.js";import"./useButton-pbsDKlJO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-Cseqhopy.js";import"./composite-DrRmP47D.js";import"./inertValue-DTwiBmmM.js";import"./usePopupHandleStore-BbQPrRJZ.js";import"./DialogRoot-WblKGnDD.js";import"./x-C5zrM1Ep.js";import"./createLucideIcon-Hj_18kPi.js";import"./badge-CC8CXcgE.js";import"./index-B8k91cqS.js";import"./helpers-DuBUz9Gk.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-ks8a9mu8.js";import"./accordion-CzTEgWTj.js";import"./accordion-B8yErmuY.js";import"./slot-0I2QiHkm.js";import"./useRender-ClNN4CTJ.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-DRmV8l7l.js";import"./useControlled-BbeaqxtO.js";import"./CompositeList-CJmslPwv.js";import"./useCompositeListItem-vNhBxor8.js";import"./useCollapsiblePanel-WmUg_-YI.js";import"./chevron-down-C1UkRT0e.js";import"./skeleton-Cpq9DLW4.js";import"./use-api-bQKgQD1B.js";import"./store-oUM-hspS.js";import"./index-BQtWxsvZ.js";import"./enums-BHPUDnTo.js";import"./schemas-C5jySIcZ.js";import"./scale-BfX9ZIY3.js";import"./flask-conical-Uz1kyqFv.js";import"./square-pen-qzOwjlT0.js";import"./index-QkByH3iZ.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-D-Th5naj.js";import"./request-BSoC-7NL.js";import"./trackPosthogEvent-DtCf5W6I.js";import"./package-x-wPYleeuf.js";import"./arrow-up-right-1TZ3mhGd.js";import"./chunk-WWGJGFF6-DqvP6X5t.js";import"./Indicator-5JH709Kl.js";import"./Button-Zfity1S6.js";import"./loader-circle-Be7EBphC.js";const{expect:o,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:w}){return a.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?a.jsx(h,{formulaId:r||null}):e==="inline"?a.jsxs("p",{children:["Compare against"," ",a.jsx(v,{formulaId:r||null,formulaName:w}),"."]}):a.jsx(f,{formulaId:r||null,formulaName:w,children:a.jsx(b,{children:"Open recipe preview"})})})}const tr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:g()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

### API and states
formulaId is a string or null; null gives details-unavailable content without a request. formulaName names the dialog and mention. Dialog children must accept the shared DialogTrigger asChild props. Ready, pending, empty and error examples use actual responses; the processing example contains a mixing step. Open recipe links to the source's existing \`/formulas/{id}\` route in a new tab. No recipe is saved or applied.

### Accessibility and host obligations
The inline button is named by the recipe, the modal is titled and scroll capped, and the shared Base UI dialog adapter owns Escape/focus return. Keep ingredients and processing details read-only. Yield/cost values are explicit finite sample responses, not client-calculated authoritative results. Keyboard and click dismissal are exercised; server calculations and browser downloading remain integration responsibilities.`}}}},n={},s={play:async({canvasElement:e})=>{await y.click(i(e).getByRole("button",{name:"@Oat cocoa drink"}));const r=i(await i(document.body).findByRole("dialog"));await o(await r.findByText("Oat flour")).toBeVisible(),await o(await r.findByText("Mix beverage")).toBeVisible(),await y.keyboard("{Escape}"),await o(i(document.body).queryByRole("dialog")).not.toBeInTheDocument()}},p={args:{surface:"preview"},play:async({canvasElement:e})=>{await o(await i(e).findByText("Mix beverage")).toBeVisible()}},m={args:{surface:"preview"},parameters:{msw:{handlers:g("loading")}}},c={args:{surface:"preview"},parameters:{msw:{handlers:g("error")}},play:async({canvasElement:e})=>{await o(await i(e).findByText("Local recipe preview unavailable")).toBeVisible()}},l={args:{surface:"preview"},parameters:{msw:{handlers:g("empty")}}},d={args:{surface:"preview",formulaId:""}},u={args:{surface:"dialog"},parameters:{docs:{description:{story:"Trigger → titled modal → formula details → initial ingredients → processing steps → source-recipe link. Open the real modal to inspect its sections."}}}},t={args:{surface:"preview"}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "@Oat cocoa drink"
    }));
    const dialog = within(await within(document.body).findByRole("dialog"));
    await expect(await dialog.findByText("Oat flour")).toBeVisible();
    await expect(await dialog.findByText("Mix beverage")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect(within(document.body).queryByRole("dialog")).not.toBeInTheDocument();
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByText("Mix beverage")).toBeVisible();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("loading")
    }
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("empty")
    }
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview",
    formulaId: ""
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  }
}`,...t.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...t.parameters?.docs?.description}}};const or=["Playground","OpenMention","Processing","Loading","Error","Empty","NoIdentifier","Anatomy","AnatomyPreview"];export{u as Anatomy,t as AnatomyPreview,l as Empty,c as Error,m as Loading,d as NoIdentifier,s as OpenMention,n as Playground,p as Processing,or as __namedExportsOrder,tr as default};
