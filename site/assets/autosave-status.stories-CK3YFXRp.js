import{j as a}from"./iframe-zfeMCeQO.js";/* empty css                      */import{u as d,o as l}from"./store-Bo_-py5W.js";import{B as v}from"./button-CzpKqr-9.js";import{A as c}from"./autosave-status-fDbVfemh.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DZ4u1jVY.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CYTR785n.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-C9PZTKXn.js";import"./createLucideIcon-LTe-CWuo.js";import"./scale-BiABqcH2.js";import"./flask-conical-CypM2Ipy.js";import"./square-pen-ZZep9I57.js";import"./index-BnRjwGKs.js";import"./index-DQ7cSNtn.js";import"./index-DgfIOGks.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-C00xcRTG.js";import"./useRender-DSUT71JG.js";import"./useRenderElement-B6WIWWUA.js";import"./Indicator-CP6GSsak.js";import"./cn-a2cGjBH1.js";import"./Button-Ds7GrcJ-.js";import"./useButton-CaWK90hu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-lsIT1VoJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DIB4jhkl.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-DiRZMaQ0.js";import"./ReactStore-CINsi6-p.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B5PhrFQh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DcJZltjV.js";import"./with-selector-C6bsjJA2.js";import"./FloatingRootStore-DAwZeNL5.js";import"./useOpenChangeComplete-C7-6S9NG.js";import"./useAnimationFrame-C2KrDMnx.js";import"./useOnMount-CDOjrfi0.js";import"./useTimeout-DBmYEyHS.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DV1Gu-C7.js";import"./store-D8pH9lMn.js";import"./useValueAsRef-75i4NIWf.js";import"./useBaseUiId-0ZuXUbBo.js";import"./safePolygon-aKhQaV3J.js";import"./useFocus-Csm6JID8.js";import"./usePopupHandleStore-DNWHSuEt.js";import"./FloatingPortalLite-Ch97PvFl.js";import"./usePositioner-Df7FwWqt.js";import"./DirectionContext-BPYVrXcp.js";import"./ProxyLoader-CPaN-ZnW.js";import"./numeric-defaults-ob1_9KxY.js";import"./useTranslation-u_CTluFY.js";import"./circle-check-DNNoff63.js";import"./circle-alert-DSo2r9yV.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Ht={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};const _t=["Saving","Saved","Failed","StateJourney"];export{i as Failed,n as Saved,r as Saving,s as StateJourney,_t as __namedExportsOrder,Ht as default};
