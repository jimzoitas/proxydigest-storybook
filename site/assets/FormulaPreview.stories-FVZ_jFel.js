import{j as a}from"./iframe-CwKsx64y.js";import{r as g}from"./ai-output-D_Sj9phH.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-BDuNRDGb.js";import{B as b}from"./button-CGO5XQ52.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-B1VpyQR6.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-CqXJmGQJ.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-oJlHFYGd.js";import"./overlay-events-YGUuXG6V.js";import"./as-child-button-Br02My1H.js";import"./AlertDialogTrigger-hnK9xghy.js";import"./DialogTrigger-Cdk9wqDC.js";import"./useIsoLayoutEffect-KSVoQ7Kp.js";import"./useRenderElement-Bstbozfz.js";import"./useOpenInteractionType-C4nMd2u9.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-U5-re5ej.js";import"./useOnMount-Ba2wL_GR.js";import"./useAnimationFrame-CCIiBDtn.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DE7lhNKd.js";import"./index-DedrH4ys.js";import"./index-C1DJuw5w.js";import"./reason-parts-D0Ntihjt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-ppQT70Lx.js";import"./with-selector-DkI5xee5.js";import"./useValueAsRef-9myIEZ3J.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BhjqHnbV.js";import"./useOpenChangeComplete-CZmcr7RL.js";import"./useTransitionStatus-DNM4X1Rg.js";import"./useValueChanged-BScBcr0b.js";import"./store-DkYLJM4R.js";import"./useButton-BmKKevu_.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-B8OyEu17.js";import"./composite-DrRmP47D.js";import"./inertValue-NbM98Bag.js";import"./usePopupHandleStore-CGcG_KNQ.js";import"./DialogRoot-_6IJCg6d.js";import"./x-D-C83bcH.js";import"./createLucideIcon-s4YglMKd.js";import"./badge-C4sTlNWh.js";import"./index-B8k91cqS.js";import"./helpers-CSvNjcDD.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-C0HfLu0C.js";import"./accordion-Ch-ZzjJW.js";import"./accordion-gX3mQpDy.js";import"./slot-_hv4aKZj.js";import"./useRender-Cr-6g2QJ.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-Dw5cT9Ny.js";import"./useControlled-DwiUVWnC.js";import"./CompositeList-BRqZAfeD.js";import"./useCompositeListItem-BEEWtzb8.js";import"./useCollapsiblePanel-2FBFizE_.js";import"./chevron-down-CL1NBhYu.js";import"./skeleton-CsUllhef.js";import"./use-api-4fLYZ5pL.js";import"./store-DUGH79gD.js";import"./index-BQtWxsvZ.js";import"./enums-CCmbplM1.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CiTOPSna.js";import"./scale-BKexVfog.js";import"./flask-conical-BGFNAejO.js";import"./square-pen-APzp3HE3.js";import"./index-B6-KOU2w.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-DiOnhjGy.js";import"./request-DsTxcccE.js";import"./trackPosthogEvent-Du1tUN6F.js";import"./package-x-qbOhnAFV.js";import"./arrow-up-right-l82twhGW.js";import"./chunk-WWGJGFF6-DDJDfUHv.js";import"./Indicator-DaekGEWl.js";import"./Button-rkoxqNrk.js";import"./loader-circle-Ceada4JI.js";const{expect:o,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:w}){return a.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?a.jsx(h,{formulaId:r||null}):e==="inline"?a.jsxs("p",{children:["Compare against"," ",a.jsx(v,{formulaId:r||null,formulaName:w}),"."]}):a.jsx(f,{formulaId:r||null,formulaName:w,children:a.jsx(b,{children:"Open recipe preview"})})})}const or={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:g()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
