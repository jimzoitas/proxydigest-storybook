import{j as a}from"./iframe-BUDaFdQ9.js";import{r as g}from"./ai-output-CMQ4YIc9.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-BJWv-wxy.js";import{B as b}from"./button-BdoyRlhu.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-DGMZ5KVN.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-CbW2hrXF.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DGmqboud.js";import"./overlay-events-CaGwGaKl.js";import"./as-child-button-CK_zDycv.js";import"./AlertDialogTrigger-C8P4d23y.js";import"./DialogTrigger-CwRT4hRC.js";import"./useIsoLayoutEffect-DcSnwA-s.js";import"./useRenderElement-Cjfvgsqw.js";import"./useOpenInteractionType-WH1NNcbU.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BvA7dCdn.js";import"./useOnMount-Ce7taJXD.js";import"./useAnimationFrame-B7gpASwr.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-C-kVFQO4.js";import"./index-BvkMOXB4.js";import"./index-D3vewdwn.js";import"./reason-parts-BXnykhF_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CPKFAday.js";import"./with-selector-DyP5kNBn.js";import"./useValueAsRef-DtFihlBQ.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BYBzGxjs.js";import"./useOpenChangeComplete-RagWl_mZ.js";import"./useTransitionStatus-scHsS7mF.js";import"./useValueChanged-BnT54ixY.js";import"./store-CXvyP9Yz.js";import"./useButton-DVqP3gGh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BGg-IntV.js";import"./composite-DrRmP47D.js";import"./inertValue-BtABreOZ.js";import"./usePopupHandleStore-hfPTFmJt.js";import"./DialogRoot-0ZA-mRsn.js";import"./x-CTaAtTan.js";import"./createLucideIcon-hX0SH0rq.js";import"./badge-DkHtkvi5.js";import"./index-B8k91cqS.js";import"./helpers-CYcTbJJP.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-DUERVs_D.js";import"./accordion-Cljb9Mqe.js";import"./accordion-6c_Za1uo.js";import"./slot-CGyEd-P5.js";import"./useRender-CwM6MYf9.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-CW_F8X5Y.js";import"./useControlled-D2ra5VDJ.js";import"./CompositeList-DGkTLvTE.js";import"./useCompositeListItem-DMPwA4Y7.js";import"./useCollapsiblePanel-B4QMOPAb.js";import"./chevron-down-niQ89XE8.js";import"./skeleton-Nl-1tjno.js";import"./use-api-DWcvAEV3.js";import"./store-tIPrRwUW.js";import"./index-BQtWxsvZ.js";import"./enums-crc2hagg.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-3eUY3LP0.js";import"./scale-DaRvixzY.js";import"./flask-conical-BlvIOF9q.js";import"./square-pen-3BELg447.js";import"./index-CCYBOcyi.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-B6vUDmGK.js";import"./request-ITUYt9uW.js";import"./trackPosthogEvent-CH_SOfgO.js";import"./package-x-DtKFFdCS.js";import"./arrow-up-right-Du8PQJQ9.js";import"./chunk-WWGJGFF6-C4eiJhg_.js";import"./Indicator-BgWL7nch.js";import"./Button-DLUvr9-p.js";import"./loader-circle-DfpSPmVe.js";const{expect:o,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:w}){return a.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?a.jsx(h,{formulaId:r||null}):e==="inline"?a.jsxs("p",{children:["Compare against"," ",a.jsx(v,{formulaId:r||null,formulaName:w}),"."]}):a.jsx(f,{formulaId:r||null,formulaName:w,children:a.jsx(b,{children:"Open recipe preview"})})})}const or={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:g()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
}`,...t.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...t.parameters?.docs?.description}}};const nr=["Playground","OpenMention","Processing","Loading","Error","Empty","NoIdentifier","Anatomy","AnatomyPreview"];export{u as Anatomy,t as AnatomyPreview,l as Empty,c as Error,m as Loading,d as NoIdentifier,s as OpenMention,n as Playground,p as Processing,nr as __namedExportsOrder,or as default};
