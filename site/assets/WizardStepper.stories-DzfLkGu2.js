import{j as m}from"./iframe-fGB-zvpx.js";import{u as l}from"./useTranslation-C7Fq8AaE.js";import{S as d}from"./stepper-JmczyxAe.js";import"./preload-helper-PPVm8Dsz.js";import"./indicator-o5e_GW0t.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-N0cOMO8E.js";import"./useRender-BnkXIJki.js";import"./useRenderElement-CdGnls0R.js";import"./chevron-right-DI7DQCSE.js";import"./createLucideIcon-Dw-3MeJl.js";import"./icon-DNM0lp0o.js";import"./circle-alert-D8GzShLH.js";import"./check-BGrlKTXE.js";function u(i){const{t}=l("ingredients");return[{id:"details",title:t("importData.wizard.steps.batchDetails.title","Batch details")},{id:"ingredients",title:t("importData.wizard.steps.ingredientsAndDocuments.title","Ingredients & Documents"),help:t("importData.wizard.steps.ingredientsAndDocuments.subtitle","Add ingredients and their documents")},{id:"enrichment",title:t("importData.wizard.steps.enrichmentSettings.title"),help:t("importData.wizard.steps.enrichmentSettings.subtitle")},{id:"review",title:t("importData.wizard.steps.detailsProcessing.title"),help:t("importData.wizard.steps.detailsProcessing.subtitle")},{id:"ingest",title:t("importData.wizard.steps.reviewSubmit.title"),help:t("importData.wizard.steps.reviewSubmit.subtitle")}].map((e,s)=>({...e,disabled:s!==i}))}function c({activeStep:i,finalStepCompleted:t=!1}){const{t:a}=l(["ingredients","common"]),e=u(i).slice(1);return m.jsx(d,{"data-testid":"cdi-wizard-stepper","aria-label":a("importData.wizard.steps.ariaLabel","Import steps"),completedLabel:a("common:creationSteps.completed"),layout:"scroll",currentStepId:t?void 0:i,steps:e.map(({title:s},n)=>({id:n+1,title:s,completed:n+1<i||t&&n+1===i}))})}c.__docgenInfo={description:"Existing starts after setup, so its import rail keeps four numbered steps.",methods:[],displayName:"WizardStepper",props:{activeStep:{required:!0,tsType:{name:"number"},description:""},finalStepCompleted:{required:!1,tsType:{name:"boolean"},description:"Mark the active step as completed, e.g. once the batch reaches a terminal state",defaultValue:{value:"false",computed:!1}}}};const{expect:o,within:p}=__STORYBOOK_MODULE_TEST__,_={title:"Product examples/Ingredients/Import steps",component:c,args:{activeStep:2}},r={play:async({canvasElement:i})=>{const a=p(i).getByRole("navigation");await o(a).toHaveAttribute("data-layout","scroll");const e=p(a).getAllByRole("listitem");if(await o(e).toHaveLength(4),await o(e[1]).toHaveAttribute("aria-current","step"),await o(e[1]).not.toHaveTextContent("Choose what information to extract"),a.clientWidth){const{top:s}=e[0].getBoundingClientRect();await Promise.all(e.map(n=>o(n.getBoundingClientRect().top).toBeCloseTo(s)))}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const rail = canvas.getByRole("navigation");
    await expect(rail).toHaveAttribute("data-layout", "scroll");
    const steps = within(rail).getAllByRole("listitem");
    await expect(steps).toHaveLength(4);
    await expect(steps[1]).toHaveAttribute("aria-current", "step");
    await expect(steps[1]).not.toHaveTextContent("Choose what information to extract");
    if (rail.clientWidth) {
      const {
        top
      } = steps[0].getBoundingClientRect();
      await Promise.all(steps.map(step => expect(step.getBoundingClientRect().top).toBeCloseTo(top)));
    }
  }
}`,...r.parameters?.docs?.source},description:{story:"Existing begins at Ingredients & documents. Batch details is a separate page.",...r.parameters?.docs?.description}}};const A=["TitlesOnly"];export{r as TitlesOnly,A as __namedExportsOrder,_ as default};
