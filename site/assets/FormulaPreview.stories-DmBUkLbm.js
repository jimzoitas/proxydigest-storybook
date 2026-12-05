import{j as a}from"./iframe-CzpW173f.js";import{r as g}from"./ai-output-rMYFp1sU.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-DhdlupLn.js";import{B as b}from"./button-nA5xNk2e.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-BpZIayrb.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-D1q9X-4x.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DwvSzTTK.js";import"./overlay-events-C8krc75d.js";import"./as-child-button-DH5STwmr.js";import"./AlertDialogTrigger-zwAhEax5.js";import"./DialogTrigger-DtZIkqyv.js";import"./useIsoLayoutEffect-DINw2wbv.js";import"./useRenderElement-CDFnWESz.js";import"./useOpenInteractionType-CINXpXPA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CRnBbclo.js";import"./useOnMount-DB7Wc4PX.js";import"./useAnimationFrame-Qs_UOnus.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CQaJgFAH.js";import"./index-CEzLPitI.js";import"./index-BIQeTK83.js";import"./reason-parts-Dx51_rqx.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BeMVJLU-.js";import"./with-selector-DGjZVxgu.js";import"./useValueAsRef-jLnKnzZL.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CVmwK-VA.js";import"./useOpenChangeComplete-B-F7-Vv6.js";import"./useTransitionStatus-CxlKZozH.js";import"./useValueChanged-BQe0aSIf.js";import"./store-C5VXsyJu.js";import"./useButton-C0VOfb7x.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CEDkNPsR.js";import"./composite-DrRmP47D.js";import"./inertValue-DjEMFdnZ.js";import"./usePopupHandleStore-BWr_uHnj.js";import"./DialogRoot-Bui72Odv.js";import"./x-CBCGKkmR.js";import"./createLucideIcon-Dkh4xIlP.js";import"./badge-Ds-BgDTS.js";import"./index-B8k91cqS.js";import"./helpers-BxQmZLYz.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-DUNn0Exu.js";import"./accordion-B8MtDMZy.js";import"./accordion-DvpMjFZy.js";import"./slot-CHkpYpHz.js";import"./useRender-BIMEW8xC.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-Pig54qfu.js";import"./useControlled-BU1Aw197.js";import"./CompositeList-BWu9gb-d.js";import"./useCompositeListItem-Cxh36yN1.js";import"./useCollapsiblePanel-BAGAFrZQ.js";import"./chevron-down-KHXOXXo2.js";import"./skeleton-Ctu24TuI.js";import"./use-api-B_y5_Q-E.js";import"./store-DyBL6O6V.js";import"./index-BQtWxsvZ.js";import"./enums-UACQW5uK.js";import"./schemas-CZ5Z7o0w.js";import"./scale-3PRjY3Q-.js";import"./flask-conical-CKQ9eB-K.js";import"./square-pen-C90FKpCo.js";import"./index-BKNus59m.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-BdKNuae-.js";import"./request-CV4EhIyd.js";import"./trackPosthogEvent-PhjV2cQl.js";import"./package-x-CXHHliSW.js";import"./arrow-up-right-BuFUfhcX.js";import"./chunk-WWGJGFF6-ClREYNof.js";import"./Indicator-CzAh9-zy.js";import"./Button-DqNVzJn-.js";import"./loader-circle-Djy9giSK.js";const{expect:o,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:w}){return a.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?a.jsx(h,{formulaId:r||null}):e==="inline"?a.jsxs("p",{children:["Compare against"," ",a.jsx(v,{formulaId:r||null,formulaName:w}),"."]}):a.jsx(f,{formulaId:r||null,formulaName:w,children:a.jsx(b,{children:"Open recipe preview"})})})}const tr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:g()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
