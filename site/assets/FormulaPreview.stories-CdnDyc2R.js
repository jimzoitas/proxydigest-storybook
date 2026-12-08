import{j as a}from"./iframe-PRbeaco5.js";import{r as g}from"./ai-output-BQVEpjPg.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-CIwNOC7f.js";import{B as b}from"./button-XOU6XfEY.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-BFmp3pvc.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-19wzNoB0.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DzI3Bh0R.js";import"./overlay-events-KH0AwDSw.js";import"./as-child-button-Ds7F5cFm.js";import"./AlertDialogTrigger-CYxiGl5F.js";import"./DialogTrigger-Ctjw62l4.js";import"./useIsoLayoutEffect-BY7vlNel.js";import"./useRenderElement-BiO2GhgR.js";import"./useOpenInteractionType-BRDdXRM2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CuNDBZ5I.js";import"./useOnMount-BpCq994W.js";import"./useAnimationFrame-CGM7pA9k.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DDk-dMBj.js";import"./index-C4Gi-GCc.js";import"./index-jo9OeEl_.js";import"./reason-parts-B-uZDyLN.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Brz9BwYZ.js";import"./with-selector-BDARb9YH.js";import"./useValueAsRef-Lg8kfqFO.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CKsMIfhq.js";import"./useOpenChangeComplete-CCuOtL1o.js";import"./useTransitionStatus-Bciy_NVo.js";import"./useValueChanged-B3CaI0hi.js";import"./store-CavrCiL1.js";import"./useButton-BhexMqY1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CRbAULKe.js";import"./composite-DrRmP47D.js";import"./inertValue-DqWXrZBd.js";import"./usePopupHandleStore-DWMfKEuC.js";import"./DialogRoot-BpDDJxe3.js";import"./x-DdR3jSES.js";import"./createLucideIcon-CrJ2zuZo.js";import"./badge-DnLJNCnX.js";import"./index-B8k91cqS.js";import"./helpers-CHloZ80O.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-VINno5yQ.js";import"./accordion-DZDwFSM6.js";import"./accordion-CikmEV1N.js";import"./slot-D2cVog1q.js";import"./useRender-Bspd7swU.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-CA7UHv6H.js";import"./useControlled-C-vcpVnn.js";import"./CompositeList-BF4lT9aY.js";import"./useCompositeListItem-Cah8_dwH.js";import"./useCollapsiblePanel-CNJC_VuA.js";import"./chevron-down-G9C75pvD.js";import"./skeleton-D5V9gIgs.js";import"./use-api-qb8mp6J_.js";import"./store-BzMH-9QR.js";import"./index-BQtWxsvZ.js";import"./enums-BMJJc5eV.js";import"./schemas-C5jySIcZ.js";import"./scale-DHtRIMuS.js";import"./flask-conical-BXSmUztC.js";import"./square-pen-DKW40BCi.js";import"./index-DouI9q8x.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-C8z07oX-.js";import"./request-BBsdH0nw.js";import"./trackPosthogEvent-D73dfsWy.js";import"./package-x-4ARQkbm6.js";import"./arrow-up-right-pvXUbVft.js";import"./chunk-WWGJGFF6-DowK95eY.js";import"./Indicator-CYXjDA7y.js";import"./Button-CkhdXyTE.js";import"./loader-circle-DNfQmgEq.js";const{expect:o,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:w}){return a.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?a.jsx(h,{formulaId:r||null}):e==="inline"?a.jsxs("p",{children:["Compare against"," ",a.jsx(v,{formulaId:r||null,formulaName:w}),"."]}):a.jsx(f,{formulaId:r||null,formulaName:w,children:a.jsx(b,{children:"Open recipe preview"})})})}const tr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:g()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
