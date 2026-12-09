import{j as a}from"./iframe-B7IXMWwg.js";/* empty css                      */import{u as d,o as l}from"./store-CHFOkLrD.js";import{B as v}from"./button-pqSN5u-B.js";import{A as c}from"./autosave-status-DoixTIBN.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DHkNz35e.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CGdstWa5.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DWe7TBcx.js";import"./createLucideIcon-BasYUFmS.js";import"./scale-BJTrp1g8.js";import"./flask-conical-Cc-LIytt.js";import"./square-pen-DWXq0yBM.js";import"./index-9CytjSzg.js";import"./index-Bq5H0S8f.js";import"./index-CMbNDnbA.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CCPaPu1y.js";import"./useRender-CO_zsSq4.js";import"./useRenderElement-CqUEyVHp.js";import"./Indicator-BUz957UP.js";import"./cn-a2cGjBH1.js";import"./Button-CTlnC0G_.js";import"./useButton-BjxGNfbt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Dz4mrs7I.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-WCiwWXO5.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-BYF_FbCe.js";import"./ReactStore-BeAJZISV.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DfEDQ4pH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DDv5TfVw.js";import"./with-selector-CTXqf21p.js";import"./FloatingRootStore-tfsrM9_y.js";import"./useOpenChangeComplete-BA6poHOd.js";import"./useAnimationFrame-A0KrBL7n.js";import"./useOnMount-B6H1YElu.js";import"./useTimeout-mrhg2LMr.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CCn15hfg.js";import"./store-B98-6tlw.js";import"./useValueAsRef-CWQE_d3t.js";import"./useBaseUiId-CZXOX6yR.js";import"./safePolygon-ClMAk9t7.js";import"./useFocus-B4Uiz2DC.js";import"./usePopupHandleStore-CQCOiGMH.js";import"./FloatingPortalLite-B8bQKbM0.js";import"./usePositioner-B147A8Ii.js";import"./DirectionContext-Dc4Jy2Ff.js";import"./ProxyLoader-C14ypgLX.js";import"./numeric-defaults-CmUSL4q5.js";import"./useTranslation-CIkD-zo7.js";import"./circle-check-N_0RqTr3.js";import"./circle-alert-Ck7M1qN3.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Ut={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "loading"
          }
        }
      }
    }
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "success"
          }
        }
      }
    }
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "error"
          }
        }
      }
    }
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <SaveJourney />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "loading"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saving…");
    await userEvent.click(canvas.getByRole("button", {
      name: "success"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saved");
    await userEvent.click(canvas.getByRole("button", {
      name: "error"
    }));
    const details = canvas.getByRole("button", {
      name: "Save failed. Show details"
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await expect(await within(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required");
    await userEvent.keyboard("{Escape}");
    await expect(details).toHaveFocus();
  }
}`,...s.parameters?.docs?.source}}};const Ht=["Saving","Saved","Failed","StateJourney"];export{i as Failed,n as Saved,r as Saving,s as StateJourney,Ht as __namedExportsOrder,Ut as default};
